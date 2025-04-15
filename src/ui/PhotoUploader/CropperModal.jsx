'use client';

import { useEffect, useRef, useState } from 'react';
import {
  TbRotate2,
  TbRotateClockwise2,
  TbFlipVertical,
  TbFlipHorizontal,
} from 'react-icons/tb';
import {
  Cropper,
  CircleStencil,
  RectangleStencil,
} from 'react-advanced-cropper';
import { Checkbox, Modal, Select } from '..';

const CropperModal = ({
  open,
  file,
  aspect,
  circle = false,
  setOpen,
  setCropped,
  getUploadedIMG,
}) => {
  const cropperRef = useRef();

  const [fileURL, setFileURL] = useState('');
  const [aspectSize, setAspectSize] = useState('0');
  const [isCircle, setIsCircle] = useState(circle);

  useEffect(() => {
    if (file) {
      setFileURL(URL.createObjectURL(file));
    }
  }, [file]);

  const onRotate = (angle) => {
    const cropper = cropperRef.current;

    if (cropper) {
      cropper.rotateImage(angle);
    }
  };

  const onFlip = ({ horizontal = false, vertical = false }) => {
    const cropper = cropperRef.current;

    if (cropper) {
      cropper.flipImage(horizontal, vertical);
    }
  };

  function dataURLToBlob(dataURL) {
    const [base64Header, base64Data] = dataURL.split(',');

    const mime = base64Header.match(/:(.*?);/)[1];
    const binary = atob(base64Data);
    const length = binary.length;
    const arrayBuffer = new ArrayBuffer(length);
    const uint8Array = new Uint8Array(arrayBuffer);

    for (let i = 0; i < length; i++) {
      uint8Array[i] = binary.charCodeAt(i);
    }

    return new Blob([uint8Array], { type: mime });
  }

  const onCancelHandler = () => {
    setFileURL('');
    setAspectSize('0');
    setIsCircle(false);

    setOpen(false);
  };

  const onCrop = () => {
    const cropper = cropperRef.current;

    if (cropper) {
      const canvas = cropper.getCanvas();

      if (canvas) {
        // Get the base64 data URL from the canvas
        const dataUrl = canvas.toDataURL();

        // Convert data URL to a Blob
        const blob = dataURLToBlob(dataUrl);

        // Create a File from the Blob (you can specify the file name and type)
        const _file = new File([blob], 'cropped-image.png', {
          type: 'image/png',
        });

        setCropped(canvas.toDataURL());
        getUploadedIMG(_file);

        onCancelHandler();
      }
    }
  };

  return (
    <Modal
      open={open}
      okText='Болсон'
      widthFit
      noCloseIcon
      onOK={onCrop}
      onCancel={onCancelHandler}
    >
      <div className='w-[260px] sm:w-[480px]'>
        <Cropper
          ref={cropperRef}
          className='w-full max-h-[400px] bg-white'
          src={fileURL}
          stencilComponent={isCircle ? CircleStencil : RectangleStencil}
          stencilProps={{
            aspectRatio: aspect ? aspect : parseInt(aspectSize),
            shape: 'circle',
          }}
        />

        {file && (
          <div className='flex justify-center gap-2 mt-2'>
            {aspect ? null : (
              <Checkbox
                checked={isCircle}
                onChange={(e) => setIsCircle(e.target.checked)}
              >
                Бөөрөнхий
              </Checkbox>
            )}

            <button
              className='normal_btn text-dark'
              onClick={() => onRotate(-10)}
            >
              <TbRotate2 />
            </button>

            <button
              className='normal_btn text-dark'
              onClick={() => onRotate(10)}
            >
              <TbRotateClockwise2 />
            </button>

            <button
              className='normal_btn text-dark'
              onClick={() => onFlip({ horizontal: true })}
            >
              <TbFlipVertical />
            </button>

            <button
              className='normal_btn text-dark'
              onClick={() => onFlip({ vertical: true })}
            >
              <TbFlipHorizontal />
            </button>

            {aspect
              ? null
              : isCircle || (
                  <span className='w-32'>
                    <Select
                      options={[
                        { value: '0', label: 'Чөлөөтэй' },
                        { value: '1', label: 'Дөрвөлжин' },
                        { value: '2 / 3', label: '2:3' },
                        { value: '3 / 4', label: '3:4' },
                        { value: '3 / 5', label: '3:5' },
                        { value: '4 / 5', label: '4:5' },
                        { value: '5 / 7', label: '5:7' },
                        { value: '9 / 16', label: '9:16' },
                      ]}
                      value={aspectSize}
                      onChange={(sel) => setAspectSize(sel.value)}
                    />
                  </span>
                )}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default CropperModal;
