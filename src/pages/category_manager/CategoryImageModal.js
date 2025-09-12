import React from "react";
import { useTranslation } from "react-i18next";
import OImage from "components/reusable/OImage";

const CategoryImageModal = ({ selectedItem, setSelectedItem, closeImageModal }) => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="items-center justify-center flex overflow-y-auto overflow-x-hidden outline-none fixed inset-0 z-50 focus:outline-none">
        <div className="my-6 mx-auto relative max-w-sm w-[90%]">
          <div className="sm:py-4 sm:px-2 py-8 px-8 ">
            <div className="border-0 shadow-lg  rounded-lg relative w-full bg-white flex flex-col outline-none focus:outline-none">
              <div className="dark:bg-LightBlue dark:text-white flex items-center justify-between p-5 border-b border-solid border-slate-200 rounded-t">
                <h3 className="text-xl font-semibold">{t("VIEW_CATEGORY_IMAGES")}</h3>
                <button
                  className=" ml-auto flex text-black border-2 items-center justify-center  rounded-full  h-8 w-8l leading-none font-extralight float-right text-3x outline-none focus:outline-none"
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
              <div className="flex justify-center gap-x-4">
                <OImage src={selectedItem?.file || "/images/user.png"} className="h-[200px] object-contain w-full m-4 max-w-[300px]" />
              </div>
              <div className="dark:bg-LightBlue items-center flex justify-center p-6 border-t border-solid border-slate-200 rounded-b">
                <button
                  className="text-black font-normal bg-[#E1E1E1] px-12 py-2.5 text-sm focus:outline-none rounded outline-none  ease-linear transition-all duration-150"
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
      <div className="opacity-25 inset-0 fixed z-40 bg-black" />
    </div>
  );
};

export default CategoryImageModal;
