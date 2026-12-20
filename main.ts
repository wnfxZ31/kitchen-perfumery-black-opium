import {writeFileSync} from 'fs';
const text=`Black Opium-inspired perfume, 50 g batch (~20% concentrate).
Weigh (0.1 g scale) into a clean glass bottle:
coffee absolute 2.0 g, vanilla absolute 2.5 g, jasmine absolute 1.2 g,
orange blossom absolute 1.0 g, pear accord 0.8 g, pink pepper
essential oil 0.5 g, patchouli essential oil 1.2 g, cedarwood
essential oil 0.8 g, perfumer's alcohol (95% ethanol) 40.0 g.
Method: warm absolutes (closed bottle, warm water) until pourable.
Add coffee, vanilla, patchouli, cedarwood; swirl. Add jasmine,
orange blossom, pear, pink pepper, then alcohol; cap, shake 1 min. Macerate in a dark cupboard
4-6 weeks, shaking daily the first week, then rest 1 week; decant
or coffee-filter into a spray bottle, leaving any sediment behind.
Safety: patch-test a drop on the inner elbow and wait 24-48 hours;
stop if it itches or reddens. Check each material's supplier IFRA
limit for leave-on perfume and stay under it. Flammable: keep from
flames, eyes and children; do not ingest; avoid sun on sprayed skin.
`;
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR||'/output')+'/entry.txt',text);
