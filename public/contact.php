<?php
// Contact form handler for clarytas.com (static Next.js site on DirectAdmin hosting).
// Receives the form from /contact/ and emails it to the Clarytas team with PHP mail().
//
// SETTINGS: change the addresses below if needed.
//   $TO   = the inboxes that receive the messages, separated by commas
//   $TO_PARTNERS = the inboxes for partner applications from /partners/ (the same by default)
//   $FROM = an address on the clarytas.com domain (so the email passes SPF/DKIM on this server)

$TO   = 'office@clarytas.com, adrian.dorogan@clarytas.com, bryan.rosenthal@clarytas.com';
$TO_PARTNERS = $TO;
$FROM = 'website@clarytas.com';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function reply($code, $data) { http_response_code($code); echo json_encode($data); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['ok' => false, 'error' => 'method']);

// Only accept posts from our own pages.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== $host) reply(403, ['ok' => false, 'error' => 'origin']);

// Spam trap: bots fill the hidden "website" field. Pretend success.
if (!empty($_POST['website'])) reply(200, ['ok' => true]);

// Simple rate limit: 5 messages per IP per hour.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$dir = sys_get_temp_dir() . '/clarytas-contact';
if (!is_dir($dir)) @mkdir($dir, 0700, true);
$file = $dir . '/' . hash('sha256', $ip);
$now = time();
$hits = array_filter(array_map('intval', @file($file, FILE_IGNORE_NEW_LINES) ?: []), fn($t) => $t > $now - 3600);
if (count($hits) >= 5) reply(429, ['ok' => false, 'error' => 'rate']);
$hits[] = $now;
@file_put_contents($file, implode("\n", $hits));

function field($name, $max) {
  $v = trim((string)($_POST[$name] ?? ''));
  $v = str_replace(["\r", "\0"], '', $v);
  return mb_substr($v, 0, $max);
}
$name    = field('name', 120);
$email   = field('email', 160);
$company = field('company', 160);
$role    = field('role', 120);
$topic   = field('topic', 80);
$message = field('message', 5000);
$consent = field('consent', 5);

// Partner applications (components/PartnerForm.tsx) carry form=partner and get their own subject line.
$isPartner = field('form', 20) === 'partner';
$country = field('country', 80);
$clients = field('clients', 40);
$types = ['refer' => 'Refer', 'resell' => 'Resell', 'integrate' => 'Integrate', 'teach' => 'Training', 'unsure' => 'Not sure yet'];
$type = $types[field('partner_type', 20)] ?? '';

if ($name === '' || $company === '' || $consent !== 'yes') reply(422, ['ok' => false, 'error' => 'missing']);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) reply(422, ['ok' => false, 'error' => 'email']);
if ($isPartner && ($country === '' || $clients === '' || $type === '')) reply(422, ['ok' => false, 'error' => 'missing']);

// Header fields must be single-line.
$oneLine = fn($s) => preg_replace('/[\r\n]+/', ' ', $s);
$subject = 'Website: ' . $oneLine($topic ?: 'Contact') . ' - ' . $oneLine($company);

$body = "New message from clarytas.com\n\n"
  . "Name:    $name\n"
  . "Email:   $email\n"
  . "Company: $company\n"
  . "Role:    $role\n"
  . "Topic:   $topic\n\n"
  . "Message:\n$message\n\n"
  . "---\nSent " . gmdate('Y-m-d H:i') . " UTC from " . $ip . "\n";

if ($isPartner) {
  $TO = $TO_PARTNERS;
  $subject = '[Partner] ' . $type . ' - ' . $oneLine($company) . ' (' . $oneLine($country) . ')';
  $body = "New partner application from clarytas.com\n\n"
    . "Name:    $name\n"
    . "Email:   $email\n"
    . "Firm:    $company\n"
    . "Country: $country\n"
    . "Type:    $type\n"
    . "Clients: $clients\n\n"
    . "---\nSent " . gmdate('Y-m-d H:i') . " UTC from " . $ip . "\n";
}

$headers = [
  'From: Clarytas website <' . $FROM . '>',
  'Reply-To: ' . $oneLine($email),
  'Content-Type: text/plain; charset=UTF-8',
  'X-Mailer: clarytas-website',
];

$ok = @mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . $FROM);
if (!$ok) reply(500, ['ok' => false, 'error' => 'mail']);
reply(200, ['ok' => true]);
