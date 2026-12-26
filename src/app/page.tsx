import { getContent } from "@/lib/content";
import { DesktopHome } from "@/components/DesktopHome";

export const instant = false;

export default async function Home() {
  const content = await getContent();
  const { profile, skills, softSkills, projects, certificates } = content;

  return (
    <DesktopHome
      profile={profile}
      projects={projects}
      certificates={certificates}
      skills={skills}
      softSkills={softSkills}
    />
  );
}
