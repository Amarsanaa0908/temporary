import { MENU_ICONS } from './menu_icons';

const GetIcon = ({ name, active }) => {
  const find = MENU_ICONS(active).find((item) => item.name === name);

  if (find) {
    if (active) {
      return find?.activeIcon ? find.activeIcon : find.icon;
    } else {
      return find.icon;
    }
  }
};

export default GetIcon;
