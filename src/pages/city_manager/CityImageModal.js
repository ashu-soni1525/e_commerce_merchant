import React from "react";
import { useTranslation } from "react-i18next";
import OImage from "components/reusable/OImage";

const CityImageModal = ({ selectedItem, setSelectedItem, closeImageModal }) => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="justify-center overflow-x-hidden flex items-center overflow-y-auto fixed inset-0 z-50 focus:outline-none outline-none">
        <div className="my-6 mx-auto relative max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg relative  shadow-lg  w-full bg-white flex flex-col outline-none focus:outline-none">
              <div className="dark:bg-LightBlue flex items-center justify-between dark:text-white border-solid p-5 border-b border-slate-200 rounded-t">
                <h3 className="text-xl text-black font-semibold">{t("VIEW_SUB_CATEGORY_IMAGES")}</h3>
                <button
                  className="justify-center ml-auto flex  rounded-full items-center text-black border-2 h-8 w-8 float-right text-3xl leading-none font-extralight outline-none focus:outline-none"
                  onClick={() => {
                    closeImageModal(false);
                    setSelectedItem({});
                  }}
                >
                  <span className=" text-[#B8BBBF]  text-4xl " title="Close">
                    ×
                  </span>
                </button>
              </div>
              <div className="justify-center flex gap-x-4">
                <OImage src={selectedItem?.file || "/images/user.png"} className="h-[200px] object-contain w-full m-4 max-w-[300px]" />
              </div>
              <div className="dark:bg-LightBlue flex justify-center items-center  p-6 border-t border-solid border-slate-200 rounded-b">
                <button
                  className="text-black bg-[#E1E1E1]  px-12 py-2.5 text-sm font-normal outline-none focus:outline-none rounded ease-linear transition-all duration-150"
                  type="button"
                  title={t("O_BACK")}
                  onClick={() => {
                    closeImageModal(false);
                    setSelectedItem({});
                  }}
                >
                  {t("O_BACK")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black" />
    </div>
  );
};

export default CityImageModal;
