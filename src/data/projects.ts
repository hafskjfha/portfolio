import { Project } from "@/types/projects.types";

export const PROJECTS: Project[] = [
  {
    id: "1",
    status: "In Progress",
    techStack: ["React", "TypeScript", "Next.js", "Supabase"],
    role: "Full-Stack Developer",
    startDate: "2024.12",
    teamSize: 1,
    websiteUrl: "https://kkuko-utils.vercel.app",
    repositoryUrl: "https://github.com/SolidLoop-studio/kkuko-utils",
    content: {
      ko: {
        title: "끄코 유틸",
        description: "끄투코리아 게임 플레이어를 위한 다양한 유틸리티 도구 모음",
        purpose: "끄투코리아 플레이어들이 게임 경험을 향상시키기 위해 다양한 유틸리티 도구를 제공하는 것",
        painPoints: [
          "끄투코리아의 글자조각 조합 시스템을 쉽게 사용하기 어려움",
          "게임 내에서 사용할 대량의 단어가 있는 텍스트 파일을 관리 하기 번거로움",
          "끄투코리아에서 사용할 수 있는 단어를 찾기 어려움",
          "기타 여러 유틸리티 도구가 없음"
        ],
        solutionFeatures: [
          "글자조각 조합기: 사용자가 글자조각을 입력하면 가능한 단어 조합을 생성",
          "단어장 관리: 사용자가 단어장 텍스트 파일을 편집, 추출, 병합 등을 할 수 있는 기능 제공",
          "단어 검색기: 사용자가 특정 단어를 검색할 수 있는 기능 제공",
          "기타 유틸리티 도구: 게임 플레이에 도움이 되는 다양한 도구(예: 전적 검색기, 리플레이 분석) 제공"
        ],
        technicalChallenges: [
          "효율적인 글자조각 조합 알고리즘 구현",
          "대용량 단어장 파일의 빠른 처리 및 관리",
          "많은 단어를 표시할때 가상화와 목차 연결",
          "최소 비용으로 운영하기 위한 전략 수립"
        ],
        outcome: "끄코 유틸은 끄투코리아 플레이어들에게 필수적인 도구로 자리잡았으며, 게임 경험을 크게 향상시켰습니다. 사용자들은 글자조각 조합기와 단어장 관리 기능을 통해 게임 내에서 더 나은 성과를 거두고 있습니다.",
        learned: [
          "효율적인 알고리즘 설계 및 최적화 기술",
          "대용량 데이터 처리 및 관리 방법",
          "사용자 경험(UX) 향상을 위한 인터페이스 디자인",
          "JWT 인증 기술 및 PostgreSQL의 RLS",
          "NEXT.js의 여러 기능들 활용법",
          "상황에 맞는 기술 스택 선택 및 적용 방법"
        ]
      },
      en: {
        title: "Kkuko Utils",
        description: "A collection of various utility tools for Kkutu Korea game players",
        purpose: "To provide various utility tools for Kkutu Korea players to enhance their gaming experience.",
        painPoints: [
          "Difficulty in easily using the Kkutu Korea letter fragment combination system",
          "Cumbersome management of large word text files for in-game use",
          "Difficulty in finding available words in Kkutu Korea",
          "Lack of various other utility tools",
        ],
        solutionFeatures: [
          "Letter Fragment Combiner: Generates possible word combinations when users input letter fragments",
          "Wordbook Manager: Provides functions for users to edit, extract, merge, etc., wordbook text files",
          "Word Searcher: Provides a function for users to search for specific words",
          "Other Utility Tools: Provides various tools helpful for gameplay (e.g., match history searcher, replay analysis)"
        ],
        technicalChallenges: [
          "Implementing efficient letter fragment combination algorithms",
          "Fast processing and management of large wordbook files",
          "Virtualization and Table of Contents linking for displaying large lists of words",
          "Developing strategies for cost-effective operation"
        ],
        outcome: "Kkuko Utils has established itself as an essential tool for Kkutu Korea players, significantly improving the gaming experience. Users are achieving better results in the game through the letter fragment combiner and wordbook management functions.",
        learned: [
          "Efficient algorithm design and optimization techniques",
          "Large-scale data processing and management methods",
          "Interface design for User Experience (UX) improvement",
          "JWT authentication technology and PostgreSQL RLS",
          "How to utilize various Next.js features",
          "Selecting and applying the appropriate technology stack for different situations"
        ]
      }
    }
  },
  {
    id: "2",
    status: "Completed",
    techStack: ["React", "TypeScript", "Python", "PostgreSQL"],
    role: "Full-Stack Developer",
    startDate: "2024.7",
    endDate: "2024.12",
    teamSize: 1,
    repositoryUrl: "https://github.com/hafskjfha/Rmxn_game",
    content: {
      ko: {
        title: "끝말잇기 게임",
        description: "실시간 멀티플레이 끝말잇기 웹 게임",
        purpose: "사용자들이 실시간으로 끝말잇기 게임을 즐길 수 있는 플랫폼 제공",
        painPoints: [
          "실시간 멀티플레이 게임 구현의 복잡성",
          "효율적인 단어 검증 및 관리 필요",
        ],
        solutionFeatures: [
          "실시간 게임 매칭 및 플레이 기능",
          "단어 검증 시스템 구축",
        ],
        technicalChallenges: [
          "WebSocket을 이용한 실시간 통신 구현",
          "봇 플레이어 개발",
        ],
        outcome: "끝말잇기 게임은 같은 학교 학생들 사이에서 큰 인기를 끌었으며, 실시간 멀티플레이 기능과 효율적인 단어 검증 시스템 덕분에 긍정적인 피드백을 받았습니다.",
        learned: [
          "WebSocket을 이용한 실시간 통신 기술",
          "Django와 React를 활용한 풀스택 개발 경험",
        ]
      },
      en: {
        title: "Word Chain Game",
        description: "A real-time multiplayer word chain web game",
        purpose: "To provide a platform where users can enjoy real-time word chain games",
        painPoints: [
          "Complexity of implementing real-time multiplayer games",
          "Need for efficient word validation and management",
        ],
        solutionFeatures: [
          "Real-time game matching and play features",
          "Building a word validation system",
        ],
        technicalChallenges: [
          "Implementing real-time communication using WebSocket",
          "Developing bot players",
        ],
        outcome: "The Word Chain Game gained significant popularity among students of the same school, receiving positive feedback thanks to its real-time multiplayer features and efficient word validation system.",
        learned: [
          "Real-time communication technology using WebSocket",
          "Full-stack development experience using Django and React",
        ]
      }
    }
  },
  {
    id: "3",
    status: "Completed",
    techStack: ["React", "TypeScript", "Express", "PostgreSQL"],
    role: "Full-Stack Developer",
    startDate: "2024.8",
    endDate: "2024.10",
    teamSize: 2,
    repositoryUrl: "https://github.com/HolymolyAstatine/Douda",
    content: {
      ko: {
        title: "도우다",
        description: "학교 생활을 도와주는 웹 애플리케이션",
        purpose: "학생들이 학교 생활을 더 효율적으로 관리할 수 있도록 돕는 도구 제공",
        painPoints: [
          "학교 일정 및 과제 관리의 어려움",
          "학생들 간의 정보 공유 부족",
        ],
        solutionFeatures: [
          "시간표 및 과제 관리 기능",
          "공지사항 및 자료 공유 플랫폼 제공",
        ],
        technicalChallenges: [
          "사용자 친화적인 인터페이스 설계",
          "효율적인 데이터베이스 구조 설계",
          "JWT 인증 구현",
        ],
        outcome: "도우다는 학생들 사이에서 긍정적인 반응을 얻었으며, 학교 생활 관리에 큰 도움을 주었습니다. 사용자들은 시간표 및 게시판 기능을 특히 유용하게 사용했습니다.",
        learned: [
          "효과적인 UI/UX 디자인 원칙",
          "JWT 인증 및 권한 관리",
          "팀 협업을 통한 개발 경험",
        ]
      },
      en: {
        title: "Douda",
        description: "A web application that helps with school life",
        purpose: "To provide tools that help students manage their school life more efficiently",
        painPoints: [
          "Difficulties in managing school schedules and assignments",
          "Lack of information sharing among students",
        ],
        solutionFeatures: [
          "Timetable and assignment management features",
          "Providing a platform for announcements and resource sharing",
        ],
        technicalChallenges: [
          "Designing a user-friendly interface",
          "Designing an efficient database structure",
          "Implementing JWT authentication",
        ],
        outcome: "Douda received positive feedback among students and greatly helped in managing school life. Users found the timetable and bulletin board features particularly useful.",
        learned: [
          "Effective UI/UX design principles",
          "JWT authentication and authorization management",
          "Development experience through team collaboration",
        ]
      }
    }
  },
  {
    id: "4",
    status: "In Progress",
    techStack: ["React", "TypeScript", "Vite", "Electron"],
    role: "Full-Stack Developer",
    startDate: "2025.8",
    teamSize: 1,
    repositoryUrl: "https://github.com/SolidLoop-studio/kkuko-extension-download",
    content: {
      ko: {
        title: "끄투코리아 웹 익스텐션",
        description: "끄투코리아 게임 플레이어를 위한 웹 익스텐션",
        purpose: "끄투코리아 플레이어들이 게임 경험을 향상시키기 위해 다양한 기능을 제공하는 웹 익스텐션 개발",
        painPoints: [
          "웹게임과 Discord RPC 연동의 불가",
          "게임후 리플레이 미저장시 삭제되는 문제",
        ],
        solutionFeatures: [
          "Discord RPC 연동 기능",
          "자동 리플레이 저장 기능",
        ],
        technicalChallenges: [
          "웹 익스텐션 개발 및 배포",
          "Electron과 Vite를 활용한 익스텐션과 데스크탑 애플리케이션의 통신",
        ],
        outcome: "사용한 유저들의 긍정적인 피드백을 받고 있으며, 게임 경험을 향상시키는 데 기여하고 있습니다. 추가적인 기능 개발을 통해 더 많은 유저들에게 도움이 될 것으로 기대하고 있습니다.",
        learned: [
          "웹 익스텐션 개발 및 배포 과정",
          "Electron과 Vite를 활용한 애플리케이션 개발",
          "사용자 피드백을 반영한 지속적인 개선 방법",
        ]
      },
      en: {
        title: "Kkutu Korea Web Extension",
        description: "A web extension for Kkutu Korea game players",
        purpose: "To develop a web extension that provides various features to enhance the gaming experience for Kkutu Korea players",
        painPoints: [
          "Inability to link web games with Discord RPC",
          "Issue of replays being deleted if not saved after the game",
        ],
        solutionFeatures: [
          "Discord RPC integration feature",
          "Automatic replay saving feature",
        ],
        technicalChallenges: [
          "Web extension development and deployment",
          "Communication between extension and desktop application using Electron and Vite",
        ],
        outcome: "The extension has received positive feedback from users and is contributing to enhancing the gaming experience. It is expected to help more users through additional feature development.",
        learned: [
          "Web extension development and deployment process",
          "Application development using Electron and Vite",
          "Continuous improvement methods reflecting user feedback",
        ]
      }
    }
  }
];
