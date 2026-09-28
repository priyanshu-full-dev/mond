"use client";
import CasinoListItem from "@/components/CasinoListItem";
import LatestEvents, { MenuTabs } from "@/components/LatestEvents";
import { getCasinoDataList, getCasinoTabList } from "@/services/dashboard";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useUser } from "@/Context/UserProvider";
import { getAllList } from "@/services/layout";
import { getLocalStorage } from "@/libs/utils";
const STORAGE_URL = import.meta.env.VITE_API_STORAGE;
export default function CasinoListPage() {
  const { typeId, casinoId } = useParams();
  const { user } = useUser();
  const [casinoData, setCasinoData] = useState([]);
  const [tabList, setTabList] = useState([]);
  const [allList, setAllList] = useState(null);

  const fetchCasinoData = async () => {
    try {
      const tabList = await getCasinoTabList({ type: typeId });
      setTabList(tabList?.t1);
      const getAllListRes = await getAllList();
      setAllList(getAllListRes?.filter((item) => item?.isown));
      const data = getLocalStorage();
      const user = data?.user;
      const param = {
        gmid: casinoId ?? tabList?.t1?.[0]?.gmid,
        ismob: 1,
      };
      if (user?.parent) {
        param.parent = user.parent;
      }
      const casino = await getCasinoDataList(param);
      setCasinoData(casino?.t1);
    } catch (error) {
      console.error("Error fetching casino data:", error);
    }
  };

  useEffect(() => {
    if (!typeId) {
      // update logic here
      // notFound();
      return;
    }
    fetchCasinoData();
  }, [typeId, casinoId]);

  return (
    <div className="home-page">
      <MenuTabs />
      <div className="center-container">
        <div
          className="casino-tab-list d-xl-none casino-tab-list-with-type"
          style={{ marginBottom: "1px" }}
        >
          {/* <ul className="nav nav-pills casino-tab" id="casino-tab">
            <li className="nav-item">
              <a className="nav-link active" href="">
                <span>Our Casino</span>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="">
                <span>Our VIP Casino</span>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="">
                <span>Our Premium Casino</span>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="">
                <span>Our Virtual</span>
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link " href="">
                <span>Tembo</span>
              </a>
            </li>
          </ul> */}
          <ul className="nav nav-pills casino-tab" id="casino-tab">
            {allList?.length > 0 &&
              allList?.map((item, index) => (
                <li className="nav-item" key={index}>
                  <Link
                    to={`/casino-list/LC/${item?.ctype}`}
                    className="nav-link"
                  >
                    {/* <div className="accordion-item accordion-item-normal"> */}
                    {item?.cname}
                    {/* </div> */}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div className="container-fluid container-fluid-5 px-1">
          <div className="row row5">
            <div className="col-xl-2 d-xl-flex ps-0 pe-0 pe-xl-1">
              <ul className="nav nav-pills casino-sub-tab casino-sub-tab-responsive">
                {tabList?.length > 0 &&
                  tabList?.map(({ gname, gmid }) => (
                    <li
                      key={gmid}
                      className={`nav-item ${
                        gmid == (casinoId ?? tabList?.[0]?.gmid) ? "active" : ""
                      }`}
                    >
                      <Link
                        to={`/casino-list/LC/${typeId}/${gmid}`}
                        className={`nav-link ${
                          gmid == (casinoId ?? tabList?.[0]?.gmid)
                            ? "active"
                            : ""
                        }`}
                      >
                        <span>{gname}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="col-xl-10 col-12 px-0">
              <div className="casino-list casino-list-page casino-list-page-responsive">
                {casinoData?.length > 0 &&
                  casinoData?.map((game, index) => (
                    <CasinoListItem
                      key={index}
                      // name={game?.gname}
                      image={
                        game?.imgUrl
                          ? `${STORAGE_URL}${game?.imgUrl}`
                          : `/casino-icons/lc/${game?.imgpath}`
                      }
                      link={`/casino/${game?.gmid}`}
                      isLock={game?.cid == 19 || !user?.role?.length > 0}
                      errorMessage={
                        !user?.role?.length > 0
                          ? "Please login to access!"
                          : "This casino game is currently locked by the administrator."
                      }
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
