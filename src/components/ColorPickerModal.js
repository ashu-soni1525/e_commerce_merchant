import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import ColorPicker from "react-pick-color";
import ColorModal from "./ColorModal";

function ColorPickerModal({ colorPickerRef, setColor, color }) {
  const { t } = useTranslation();
  const [changeColor, setChangeColor] = useState(color);
  const onSave = () => {
    setColor(changeColor);
  };
  return (
    <ColorModal ref={colorPickerRef} title={t("COLOR_PICKER")} apiButtonTitle={t("O_SAVE")} onSave={onSave}>
      <ColorPicker color={"#fff"} onChange={(colorChange) => setChangeColor(colorChange.hex)} />
    </ColorModal>
  );
}

export default ColorPickerModal;
