export const analyzeCV = (cvText) => {
  const skills = ["react", "javascript", "python", "java", "css"];
  

  let matched = [];

  skills.forEach(skill => {
    if (cvText.toLowerCase().includes(skill)) {
      matched.push(skill);
    }
  });

  return matched;
};

export const matchJobs = (jobs, skills) => {
  return jobs.map(job => {
    let score = job.skills.filter(skill =>
      skills.includes(skill.toLowerCase())
    ).length;

    return { ...job, score };
  }).sort((a, b) => b.score - a.score);


};