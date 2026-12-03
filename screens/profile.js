// All achievements are derived from the current class's practice records.
function renderProfile() {
  const records = practiceRecords();
  const practiced = activities.filter(activity => records[activity.id])
    .sort((a,b) => new Date(records[b.id]) - new Date(records[a.id]));
  const total = classStarTotal();
  const allStars = activities.reduce((sum, activity) => sum + activity.difficulty, 0);
  const milestones = [
    {name:'First Steps',description:'Collect 1 class star',earned:total >= 1,progress:Math.min(total,1)+'/1 star'},
    ...[
      [5,'Spark Scout'],
      [10,'Trailblazer'],
      [20,'Adventure Captain'],
      [50,'Island Ranger'],
      [100,'Island Guardian']
    ].map(([threshold,name])=>({name,description:'Collect '+threshold+' class stars',earned:total>=threshold,progress:Math.min(total,threshold)+'/'+threshold+' stars'})),
    {name:'Superstar Master',description:'Collect all '+allStars+' class stars',earned:activities.length>0 && practiced.length===activities.length,progress:Math.min(total,allStars)+'/'+allStars+' stars'}
  ];
  const earned = milestones.filter(item=>item.earned).length;
  main.innerHTML = `<div class="page profile-page"><a class="back-link" data-back href="#/">← Back</a>
    <h1>Profile</h1>
    ${!state.signedIn ? `<section class="profile-signin empty-state"><span class="profile-hero-star">${StarGem(false)}</span><h2>Your class adventures start here.</h2><p>Log in to see practiced lessons, collected stars, and achievements for each class.</p><button class="button primary" data-login>Log in</button></section>` : `
    <section class="profile-hero" aria-label="Class progress"><div><p class="profile-eyebrow">Your class journey</p><h2>${escapeHtml(currentClass().name)}</h2><p>Every practice is another step forward.</p></div><div class="profile-star-total"><span class="profile-hero-star">${StarGem(true)}</span><div><strong>${total}</strong><span>Class stars</span></div></div></section>
    <div class="profile-stats"><div><strong>${practiced.length}<small> / ${activities.length}</small></strong><span>Lessons practiced</span></div><div><strong>${earned}<small> / ${milestones.length}</small></strong><span>Achievements earned</span></div></div>
    <section class="profile-section" aria-labelledby="achievements-title"><h2 id="achievements-title">Achievements</h2><div class="achievement-grid">${milestones.map(item=>`<article class="achievement-card ${item.earned ? 'is-earned' : ''}"><span class="achievement-icon">${StarGem(item.earned)}</span><div><h3>${item.name}</h3><p>${item.description}</p><span class="achievement-status">${item.earned ? 'Achieved' : item.progress}</span></div></article>`).join('')}</div></section>
    <section class="profile-section" aria-labelledby="island-progress-title"><h2 id="island-progress-title">Island progress</h2><div class="profile-islands">${Object.entries(CATEGORIES).map(([category,info])=>{
      const lessons = activities.filter(activity=>activity.category===category);
      const count = lessons.filter(activity=>records[activity.id]).length;
      return `<a class="profile-island ${categoryClass(category)}" href="#/library?category=${encodeURIComponent(category)}"><div><h3>${category}</h3><span>${count} of ${lessons.length} lessons practiced ${icon('arrow',18)}</span></div><progress value="${count}" max="${lessons.length}" aria-label="${category} practice progress"></progress></a>`;
    }).join('')}</div></section>
    <section class="profile-section" aria-labelledby="practiced-title"><div class="section-heading"><h2 id="practiced-title">Practiced lessons</h2><span>${practiced.length} ${practiced.length===1 ? 'lesson' : 'lessons'}</span></div>${practiced.length ? `<div class="activity-grid">${practiced.map(activity=>`<div class="profile-lesson">${ActivityCard(activity)}<p class="profile-practice-date">Practiced ${escapeHtml(new Date(records[activity.id]).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}))}</p></div>`).join('')}</div>` : `<div class="empty-state"><h3>Your first adventure is waiting.</h3><p>Mark a lesson as practiced to start collecting stars for this class.</p><a class="button primary" href="#/">Explore activities ${icon('arrow')}</a></div>`}</section>`}
    </div>`;
}
