// 페이지 제목을 가져오는 함수
const getPageTitle = (isManager: boolean, pathName: string) => {
  switch (isManager) {
    case true:
      return getTitleToManager(pathName);
    case false:
      return getTitleToUser(pathName);
  }
};

// 고객 페이지 제목
const getTitleToUser = (pathName: string) => {
  switch (pathName) {
    case "home":
      return "대시보드";
    default:
      return "-";
  }
};

// 매니저 페이지 제목
const getTitleToManager = (pathName: string) => {
  switch (pathName) {
    case "home":
      return "대시보드";
    case "user-manage":
      return "사용자 관리";
    case "house-manage":
      return "하우스 관리";
    case "schedule-manage":
      return "스케줄 관리";
    case "pet-manage":
      return "반려동물 관리";
    case "request-manage":
      return "요청 관리";
    case "branchInfo-manage":
      return "지점정보 관리";
    case "chat-manage":
      return "문의 관리";
    default:
      return "-";
  }
};

export default getPageTitle;
