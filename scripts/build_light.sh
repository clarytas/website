set -e
cd /root/clarytas-light
rm -rf components lib app && cp -r /root/clarytas-web/{components,lib,app} .
cp -r /root/tools/extra/components/* components/; cp -r /root/tools/extra/lib/* lib/; cp /root/tools/extra/fingerprint-points.json public/data/
python3 /root/tools/lighten.py .
python3 /root/tools/refine_home.py .
python3 /root/tools/refine_workflows.py .
python3 /root/tools/refine_hero.py .
#python3 /root/tools/refine_home.py . && python3 /root/tools/refine_workflows.py . && python3 /root/tools/refine_hero.py .
cp -r /root/tools/extra-light/* . 2>/dev/null; python3 /root/tools/refine_info.py . && true
python3 /root/tools/refine_marks.py .
cp /root/tools/*.py /root/tools/build_light.sh scripts/ 2>/dev/null || true
npm run build 2>&1 | grep -iE "error|warn|✓ Generating|Type error" | head -20
