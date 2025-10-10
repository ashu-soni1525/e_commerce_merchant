import ColorPickerModal from "components/ColorPickerModal";
import React, { useRef } from "react";
import { useTranslation } from "react-i18next";

function ColorButton({ viewType, setColor, color }) {
  const colorPickerRef = useRef();
  const { t } = useTranslation();
  return (
    <div>
      <button style={{ height: "46px" }} onClick={() => !viewType && colorPickerRef.current.openModal()} type="button" className="w-full text-center focus:outline-none mr-1  ease-linear transition-all duration-150 ">
        <div className="flex gap-2 items-center   ">
          <div className="w-[35px] h-[35px] border-1 border-border -500 " style={{ background: color, borderRadius: "10px" }}></div>
          <span className="text-text ">Pick Color</span>
        </div>
      </button>

      <ColorPickerModal title={t("COLOR_PICKER")} setColor={setColor} apiButtonTitle={t("O_SAVE")} colorPickerRef={colorPickerRef} color={color} />
    </div>
  );
}

export default ColorButton;
