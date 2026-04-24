import os

pages = [
    "Splash",
    "OnboardingDiscover",
    "OnboardingTrack",
    "OnboardingRoadmap",
    "Authentication",
    "DomainSelection",
    "SpecializationSelection",
    "Dashboard",
    "SkillAssessment",
    "SkillGap",
    "PersonalizedRoadmap",
    "TopicDetail",
    "CvAnalysis",
    "CvScore"
]

template = """import React from 'react';

const {name} = () => {
  return (
    <div className="bg-background min-h-screen text-on-background">
      <h1>{name}</h1>
    </div>
  );
};

export default {name};
"""

for page in pages:
    with open(f"src/pages/{page}.js", "w") as f:
        f.write(template.replace("{name}", page))

print("Scaffolded pages.")
