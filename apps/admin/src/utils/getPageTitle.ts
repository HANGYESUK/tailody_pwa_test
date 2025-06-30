const getPageTitle = (pathName: string) => {
  switch (pathName) {
    case "/webview-manage":
      return "사용자 관리";
    case "/house-manage":
      return "하우스 관리";
    case "/notification-manage":
      return "알림 관리";
  }
};

export default getPageTitle;
