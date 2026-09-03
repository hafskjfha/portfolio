import { PersonalInfo } from "@/types/personal.types";

export const PERSONAL_INFO: PersonalInfo = {
  name: "Jung Tae-Won",
  role: "Full-Stack Developer",
  socials: {
    github: "https://github.com/hafskjfha",
    linkedin: "https://www.linkedin.com/in/jtw7913",
    blog: "https://jtw7977.tistory.com",
    email: "mailto:jtw7913@gmail.com"
  },
  skills: [
    {
      category: "Languages",
      items: [
        { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" }
      ]
    },
    {
      category: "Frontend",
      items: [
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
        { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" }
      ]
    },
    {
      category: "Backend & Database",
      items: [
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" }
      ]
    },
    {
      category: "Tools",
      items: [
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
        { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" }
      ]
    }
  ],
  profiles: [
    {
      platform: "Codeforces",
      username: "jtw7913",
      url: "https://codeforces.com/profile/jtw7913"
    },
    {
      platform: "AtCoder",
      username: "jtw7913",
      url: "https://atcoder.jp/users/jtw7913"
    }
  ],
  content: {
    en: {
      aboutDescription: "I am a passionate developer dedicated to building user-friendly applications. I enjoy mastering new technologies and tackling complex challenges.",
      experiences: [
        
      ],
      interestsDescription: "When I'm not coding, I stay active and sharp by playing table tennis, chess, and video games. I also enjoy competitive programming and problem-solving, constantly honing my skills by tackling algorithmic challenges.",
    },
    ko: {
      aboutDescription: "사용자 친화적인 애플리케이션을 만드는 데 중점을 둔 열정적인 개발자입니다. 새로운 기술을 배우고 복잡한 문제를 해결하는 것을 좋아합니다.",
      experiences: [
        
      ],
      interestsDescription: "코딩을 하지 않을 때는 게임, 탁구, 체스를 즐깁니다. 또한 평소에 경쟁프로그래밍/문제해결을 즐기며, 알고리즘 문제를 풀고 있습니다.",
    }
  }
};
