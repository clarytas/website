import re
d='/root/clarytas-web/components/pages/'
p=d+'MainContent.tsx'; s=open(p).read()
s=s.replace('export default function MainContent({ v }: { v: any }) {\n  return (','export default function MainContent() {\n  const v = useHomeAnimations();\n  return (',1)
s=s.replace('/* Generated','import { useHomeAnimations } from "@/lib/home/useHomeAnimations";\n/* Generated',1)
s='"use client";\n'+s
open(p,'w').write(s)
p=d+'ContactContent.tsx'; s=open(p).read()
a=s.index('{v.sent && (')
b=s.index('</form>',a); b=s.index(')}',b)+2
s=s[:a]+'<ContactForm />'+s[b:]
s=s.replace('export default function ContactContent({ v }: { v: any }) {','export default function ContactContent() {')
s=s.replace('/* Generated','import ContactForm from "@/components/ContactForm";\n/* Generated',1)
open(p,'w').write(s)
p=d+'ResourcesContent.tsx'; s=open(p).read()
a=s.index('<section id="insights"'); b=s.index('</section>',a)+len('</section>')
s=s[:a]+'{insights}'+s[b:]
s=s.replace('export default function ResourcesContent() {','export default function ResourcesContent({ insights }: { insights: React.ReactNode }) {')
s=s.replace('href="#insights"','href="#insights"')
open(p,'w').write(s)
p=d+'AboutContent.tsx'; s=open(p).read()
a=s.index('The people behind the reports')
a=s.index('<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))"',a)
b=s.index('</section>',a)
# keep the two closing </div> of wrap container before </section>
tail=s[a:b]; cut=tail.rstrip().rfind('</div>')
s=s[:a]+'<Founders />\n'+tail[cut:]+s[b:]
s=s.replace('The people behind the reports','The founders')
s='import Founders from "@/components/Founders";\n'+s
open(p,'w').write(s)
