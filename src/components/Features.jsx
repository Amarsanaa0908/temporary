import { CheckedFill } from '@/utils/icons';
import Box from '@/utils/Box';

const Features = ({ noTitle = false, noShadow = false }) => {
  return (
    <Box
      title='Онцлог ✨'
      subtitle={noTitle || 'Таньд санал болгож буй боломжууд'}
      noShadow={noShadow}
    >
      <div className='overflow-auto'>
        <table className='w-full'>
          <thead>
            <tr className='border-b'>
              <th className='text-left pb-2'>
                <b className='text-lg font-medium'>Боломжууд</b>
              </th>

              <th className='pb-3'>
                <center>
                  <div className='w-[86px] bg-white border rounded-full py-[2px] mx-1'>
                    Free
                  </div>
                </center>
              </th>
              <th className='pb-3'>
                <center>
                  <div className='w-[86px] bg-dark text-white border rounded-full py-[2px] mx-1'>
                    Pro
                  </div>
                </center>
              </th>
              <th className='pb-3'>
                <center>
                  <div
                    className='w-[86px] bg-primary text-white rounded-full py-[2px] mx-1'
                    style={{
                      background:
                        'linear-gradient(136deg, #b947ff -14.36%, #4a19d6 52.52%, #33b3ca 122.64%)',
                    }}
                  >
                    Team
                  </div>
                </center>
              </th>
              <th className='pb-3'>
                <center>
                  <div
                    className='w-[86px] text-[#f5a800] rounded-full py-[2px] mx-1'
                    style={{
                      background:
                        'linear-gradient(94deg, #000 -3.43%, #555 104.2%)',
                    }}
                  >
                    Business
                  </div>
                </center>
              </th>
            </tr>
          </thead>

          <tbody>
            <tr className='border-b'>
              <td className='py-4'>
                24 цагийн турш үйлчилгээний цаг захиалга хүлээн авах
              </td>

              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='py-4'>
                Ажилтан тус бүр өөрийн цаг захиалгын календарийг харах, хөтлөх
              </td>

              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='py-4'>
                Нэгдсэн цаг захиалгын календар хөтлөх, хянах
              </td>

              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='py-4'>Систем ашиглах гарын авлага</td>

              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='py-4'>Дашбоард харах эрх</td>
              <td />

              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='py-4'>Систем ашиглах онлайн сургалт</td>
              <td />

              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='py-4'>Урьдчилгаа төлбөр авах</td>
              <td />

              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
            </tr>

            <tr>
              <td className='py-4'>Салбарын нэгдсэн удирдлага, дашбоард</td>
              <td className='' />
              <td className='' />
              <td className='' />

              <td>
                <center>
                  <CheckedFill />
                </center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='text-lg font-medium whitespace-nowrap py-3'>
                Тайлангийн эрх
              </td>
              <td />
              <td />
              <td />
              <td />
            </tr>

            <tr className='border-b'>
              <td className='py-4'>Гүйлгээний тайлан</td>
              <td />

              <td>
                <center className='text-gray-700'>Харах</center>
              </td>
              <td>
                <center className='text-gray-700'>Харах</center>
              </td>
              <td>
                <center className='font-medium'>Татах</center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='py-4'>Орлогын тайлан</td>
              <td />
              <td />

              <td>
                <center className='text-gray-700'>Харах</center>
              </td>
              <td>
                <center className='font-medium'>Татах</center>
              </td>
            </tr>

            <tr className='border-b'>
              <td className='py-4'>Захиалгын тайлан</td>
              <td />
              <td />

              <td>
                <center className='text-gray-700'>Харах</center>
              </td>
              <td>
                <center className='font-medium'>Татах</center>
              </td>
            </tr>

            <tr>
              <td className='pt-4'>ТОП тайлан</td>
              <td className='' />
              <td className='' />
              <td className='' />

              <td>
                <center className='font-medium'>Татах</center>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Box>
  );
};

export default Features;
