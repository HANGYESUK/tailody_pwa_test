const getPageTitle = (isManager: boolean, pathName: string) => {
  switch (isManager) {
    case true:
      return getTitleToManager(pathName);
    case false:
      return getTitleToUser(pathName);
  }
};

const getTitleToUser = (pathName: string) => {
  switch (pathName) {
    case "home":
      return "대시보드";
    default:
      return "-";
  }
};

const getTitleToManager = (pathName: string) => {
  switch (pathName) {
    case "home":
      return "대시보드";
    case "user-manage":
      return "사용자 관리";
    case "house-manage":
      return "하우스 관리";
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
