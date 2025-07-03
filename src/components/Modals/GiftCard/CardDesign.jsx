'use client';

import { useCallback, useEffect, useState } from 'react';
import { FormElement, Modal, Photo } from '@/ui';
import { CheckedFill } from '@/utils/icons';
import { apiList, callGet } from '@/axios/api';
import moment from 'moment';

const ORGA_CARTS = [
  { code: 'ORGAGIFT__1', img: '/images/orga_gift_card_1.svg' },
  { code: 'ORGAGIFT__2', img: '/images/orga_gift_card_2.svg' },
];

const CARD_WIDTH = 160;
const CARD_HEIGHT = 104;

const CardDesign = ({ open, chosenDesign, setOpen, setChosenDesign }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [designs, setDesigns] = useState([]);
  const [orgaDesigns, setOrgaDesigns] = useState([]);

  const generateOrgaCard = (cartIMG, code, name) => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = CARD_WIDTH;
      canvas.height = CARD_HEIGHT;

      const image = new Image();
      image.crossOrigin = 'anonymous'; // Заавал байхгүй бол canvas.toDataURL() error өгч болно
      image.src = cartIMG;

      image.onload = () => {
        ctx.drawImage(image, 0, 0, CARD_WIDTH, CARD_HEIGHT);

        // Текст нэмэх
        ctx.font = '450 16px Montserrat';
        ctx.fillStyle = '#1c1c1c';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';
        ctx.fillText(name, CARD_WIDTH - 32, 32);

        // Blob-р хөрвүүлээд File үүсгэх
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('Канвас хөрвүүлэлт амжилтгүй боллоо'));
            return;
          }

          const file = new File([blob], `${code}__${moment().unix()}.png`, {
            type: 'image/png',
          });

          resolve(file);
        }, 'image/png');
      };

      image.onerror = () => {
        reject(new Error('Байгууллагын нэртэй дизайн харуулхад алдаа гарлаа'));
      };
    });
  };

  const fetchData = useCallback(async () => {
    const orgaRes = await callGet(`${apiList.info}/`);
    const cartRes = await callGet(
      `${apiList.ref}filters=["parentCode","GIFTCARD"]`
    );

    if (orgaRes?.status) {
      const { data } = orgaRes;

      if (data?.name) {
        const { name } = data;
        const _name =
          String(name).length > 12 ? name.slice(0, 12) + '...' : name;

        const generated = await Promise.all(
          ORGA_CARTS.map(async ({ code, img }) => {
            const image = await generateOrgaCard(img, code, _name);

            return {
              code,
              img: image,
              preview: URL.createObjectURL(image), // image preview-д зориулсан URL
            };
          })
        );

        setOrgaDesigns(generated);
      }
    }

    if (cartRes?.items?.length > 0) {
      const { items } = cartRes;

      setDesigns(
        items.map((item) => ({
          code: item.code,
          img: item.name,
        }))
      );
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (open) {
      fetchData();
    } else {
      setIsLoading(true);
      setDesigns([]);
      setOrgaDesigns([]);
    }
  }, [open, fetchData]);

  const onChange = (design) => {
    let find = designs.find((item) => item.code === design);

    if (String(design).includes('ORGAGIFT')) {
      find = orgaDesigns.find((item) => item.code === design);
    }

    setChosenDesign(find);
    setOpen(false);
  };

  const renderCarts = (isTemplate = false) => {
    let _designs = orgaDesigns;

    if (isTemplate) {
      _designs = designs;
    }

    return (
      <ul className='grid sm:grid-cols-4 gap-3'>
        {_designs.map((design, idx) => (
          <li
            key={idx}
            className='relative cursor-pointer overflow-hidden rounded-xl transition-transform duration-300 hover:scale-110'
            onClick={() => onChange(design.code)}
          >
            {chosenDesign?.code === design.code && (
              <span className='absolute w-full h-full flex justify-end bg-gray-500/30 border border-primary rounded-xl p-2'>
                <CheckedFill />
              </span>
            )}

            <Photo
              className={`w-[${CARD_WIDTH}px] h-[${CARD_HEIGHT}px]`}
              image={isTemplate ? design.img : design.preview}
              noIMG_URL={!isTemplate}
            />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <Modal
      title='Дизайн сонгох'
      widthFit
      open={open}
      onClose={() => setOpen(false)}
    >
      <div className='flex flex-col gap-3'>
        <span className='text-center text-gray-500 text-sm border-b pb-2'>
          Та дижитал бэлгийн картын дизайнаас аль нэгийг нь сонгоно уу
        </span>

        {isLoading ? (
          <center>
            <span className='load_spinner w-6' />
          </center>
        ) : (
          <>
            <FormElement
              label='Байгууллагын нэртэй дизайн'
              hideAsterisk
            >
              {renderCarts()}
            </FormElement>

            <FormElement
              label='Картын дизайнууд'
              hideAsterisk
            >
              {renderCarts(true)}
            </FormElement>
          </>
        )}
      </div>
    </Modal>
  );
};

export default CardDesign;
