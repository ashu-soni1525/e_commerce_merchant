import { Dialog ,DialogContent, DialogContentText, Slider } from "@mui/material";
import { useTranslation } from "react-i18next";
import AvatarEditor from "react-avatar-editor";

function CropImage({ setOpen, open, picture ,setPicture }) {
    console.log(open ,picture ,'jhfjhgjfdhgkfdj================')
    const { t } = useTranslation();
    
    let editor = "";

    const setEditorRef = (ed) => {
        editor = ed;
    };

    const handleSlider = (event, value) => {
        console.log(value ,'value')
        setPicture({
            ...picture,
            zoom: value,
        });
    };

    const handleCancel = () => {
        setPicture({
            ...picture,
            cropperOpen: false,
        });
        setOpen(false);
    };


    const handleSave = async (e) => {
        if (setEditorRef) {
            const canvasScaled = editor.getImageScaledToCanvas();
            const croppedImg = canvasScaled.toDataURL();
            setPicture({
                ...picture,
                img: null,
                cropperOpen: false,
                croppedImg,
            });
            setOpen(false);
        }
    };
    return (
      
        <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    {picture.cropperOpen && (
                        <div className="pb-0 bg-white shadow-lg mt-[30px]">
                            <AvatarEditor ref={setEditorRef} height={200} border={50} image={picture.img} width={200} color={[255, 255, 255, 0.6]} rotate={0} scale={picture.zoom} sc className="m-auto mb-4" />
                            <Slider aria-label="raceSlider" min={1} max={10} value={picture.zoom} step={0.1} onChange={handleSlider} />
                            <div className="flex items-center justify-center  border-solid border-slate-200 rounded-b p-6 border-t ">
                                <button className="text-black    px-12 py-2.5 text-sm outline-none focus:outline-none rounded mr-6 bg-[#E1E1E1] font-normal  ease-linear transition-all duration-150" type="button" onClick={handleCancel}>
                                    {t("CANCEL")}
                                </button>
                                <button
                                    className=" bg-gradientTo cursor-pointer  text-white active:bg-emerald-600 font-normal text-sm px-8 py-2.5 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1  ease-linear transition-all duration-150"
                                    type="submit"
                                    onClick={handleSave}
                                >
                                    {t("O_SAVE")}
                                </button>
                            </div>
                        </div>
                    )}
                </DialogContentText>
            </DialogContent>
        </Dialog>
        
    )
}
export default CropImage