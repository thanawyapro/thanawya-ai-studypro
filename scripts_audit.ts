import { EDUCATION_DATA } from './src/data.ts';
for (const grade of EDUCATION_DATA) {
  for (const term of grade.terms) {
    for (const track of term.tracks) {
      const visible = track.subjects.filter((s:any)=>s.visibleByDefault !== false);
      console.log('\n###', grade.gradeTitle, term.termTitle, track.trackTitle, 'visible', visible.length);
      for (const s of visible) {
        const units=s.units?.length||0;
        const lessons=s.units?.reduce((a:any,u:any)=>a+(u.lessons?.length||0),0)||0;
        console.log('-', s.title, '|', s.sourceStatus, '|', units, 'وحدات', lessons, 'دروس', '| first:', s.units?.[0]?.title);
      }
    }
  }
}
