import React, { useImperativeHandle, forwardRef } from "react";
import { useTranslation } from "react-i18next";
import OButton from "./reusable/OButton";

const ColorModal = forwardRef(({ title, children, apiButtonTitle, onSave }, ref) => {
  const { t } = useTranslation();
  const [open, setOpen] = React.useState(false);

  useImperativeHandle(ref, () => ({
    openModal: () => setOpen(true),
    closeModal: () => setOpen(false),
  }));

  return (
    <>
      {open && (
        <>
          <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
            <div className="relative w-auto my-6 mx-auto max-w-7xl">
              {/* content */}
              <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-bg outline-none focus:outline-none">
                {/* header */}
                <div className="flex items-center justify-between p-2 border-b border-solid border-slate-200 rounded-t ">
                  <h3 className="text-xl font-semibold text-text ">{t(title)}</h3>
                  <button className=" ml-auto flex items-center justify-center  text-text  border-2 rounded-full  h-8 w-8 float-right text-3xl leading-none font-extralight outline-none focus:outline-none" onClick={() => setOpen(false)}>
                    <span className=" text-text   text-4xl " title="Close">
                      ×
                    </span>
                  </button>
                </div>
                {/* body */}
                <section className=" p-5">{children}</section>
                {/* footer */}
                <div className={`flex items-center ${apiButtonTitle ? "justify-between" : "justify-end"} p-2 border-t border-solid border-slate-200 rounded-b`}>
                  <button title={t("O_BACK")} className="text-text  bg-[#E1E1E1] font-normal px-8 py-2.5 text-sm outline-none focus:outline-none rounded mr-6  ease-linear transition-all duration-150" onClick={() => setOpen(false)} type="button">
                    {t("O_BACK")}
                  </button>

                  {apiButtonTitle && (
                    <OButton
                      extraClasses="text-[#fff]"
                      label={<>{t(apiButtonTitle)}</>}
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onSave();
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="opacity-25 fixed inset-0 z-40 bg-black" />
        </>
      )}
    </>
  );
});

export default ColorModal;
