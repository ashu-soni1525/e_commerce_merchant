import React from "react";
import { useTranslation } from "react-i18next";
import OImage from "components/reusable/OImage";

const CountryImageModal = ({ selectedItem, setSelectedItem, closeImageModal }) => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="justify-center items-center overflow-x-hidden flex inset-0 z-50 overflow-y-auto fixed outline-none focus:outline-none">
        <div className="my-6 mx-auto relative max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full outline-none bg-white focus:outline-none">
              <div className="dark:bg-LightBlue dark:text-white flex justify-between items-center p-5 border-b border-solid border-slate-200 rounded-t">
                <h3 className="text-xl font-semibold">{t("VIEW_CATEGORY_IMAGES")}</h3>
                <button
                  className=" ml-auto flex  justify-center items-center text-black rounded-full border-2 h-8 w-8 float-right text-3xl leading-none font-extralight outline-none focus:outline-none"
                  onClick={() => {
                    closeImageModal(false);
                    setSelectedItem({});
                  }}
                >
                  <span className="text-4xl text-[#B8BBBF]" title="Close">
                    ×
                  </span>
                </button>
              </div>
              <div className="flex justify-center gap-x-4">
                <OImage src={selectedItem?.file || "/images/user.png"} className="h-[200px] w-full m-4 object-containmax-w-[300px]" />
              </div>
              <div className="dark:bg-LightBlue flex justify-center items-center p-6 border-t border-slate-200 border-solid rounded-b">
                <button
                  className="text-black font-normal bg-[#E1E1E1] px-12 py-2.5 text-sm outline-none focus:outline-none rounded ease-linear transition-all duration-150"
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
      <div className="opacity-25 fixed z-40 inset-0 bg-black" />
    </div>
  );
};

export default CountryImageModal;
