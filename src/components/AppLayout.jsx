import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import MobileSidebar from "@/components/MobileSidebar";
import { useEffect, useState } from "react";
import { getTreeList } from "@/services/layout";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import { useDomainConfig } from "@/Context/DomainProvider";
import { useUser } from "@/Context/UserProvider";

function AppLayout({ children }) {
  const location = useLocation();
  const route = useNavigate();

  const { user } = useUser();
  const domainConfig = useDomainConfig();

  const pathname = location.pathname;

  const [treeList, setTreeList] = useState([]);
  const [allList, setAllList] = useState([]);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const fetchSidebarData = async () => {

    try {


      const getTreeData = await getTreeList();



      const treeData =
        getTreeData?.data?.t1
          ? getTreeData.data
          : getTreeData?.data?.data?.t1
          ? getTreeData.data.data
          : getTreeData;

      

      const t1 = Array.isArray(treeData?.t1)
        ? treeData.t1
        : [];

      const t2 = Array.isArray(treeData?.t2)
        ? treeData.t2
        : [];


      const sorting = [...t1, ...t2].sort(
        (a, b) =>
          Number(a?.oid || 0) -
          Number(b?.oid || 0)
      );



      // IMPORTANT
      setTreeList(sorting);

      console.log("========== fetchSidebarData END ==========");
    } catch (error) {
      console.error("========== SIDEBAR API ERROR ==========");
      console.error(error);

      setTreeList([]);
      setAllList([]);
    }
  };

  useEffect(() => {
    const isAuthPage =
      pathname === "/login" ||
      pathname === "/register" ||
      pathname === "/forgot-password" ||
      pathname.startsWith("/payment-imps") ||
      pathname.startsWith("/payment-upi") ||
      pathname.startsWith("/payment-processing");

    if (!isAuthPage) {
      fetchSidebarData();
    }
  }, [pathname]);

  const showLoginPage =
    !user &&
    pathname === "/" &&
    domainConfig?.show_login_page;

  useEffect(() => {
    if (
      !user &&
      pathname !== "/login" &&
      pathname !== "/" &&
      domainConfig?.show_login_page
    ) {
      route("/");
    }
  }, [user, pathname, domainConfig, route]);

  const isLoginPage =
    showLoginPage ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/payment-imps") ||
    pathname.startsWith("/payment-upi") ||
    pathname.startsWith("/payment-processing");

  return (
    <>
      {pathname !== "/404" ? (
        <>
          {!isLoginPage && (
            <Header onMenuClick={() => setIsMobileSidebarOpen(true)} />
          )}

          {!isLoginPage && (
            <MobileSidebar
              isOpen={isMobileSidebarOpen}
              onClose={() => setIsMobileSidebarOpen(false)}
              treeList={treeList}
              allList={allList}
            />
          )}

          <div
            className={`main-container ${
              isLoginPage ? "m-0" : ""
            }`}
          >
            {!isLoginPage && (
              <Sidebar
                treeList={treeList}
                allList={allList}
              />
            )}

            <div
              className={`center-main-container ${
                isLoginPage
                  ? "w-100 d-block p-0 m-0"
                  : ""
              }`}
            >
              {children}
            </div>
          </div>

          {!isLoginPage && <Footer />}
        </>
      ) : (
        children
      )}
    </>
  );
}

export default AppLayout;