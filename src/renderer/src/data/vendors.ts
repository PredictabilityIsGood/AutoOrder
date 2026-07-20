import { Vendor } from '@renderer/types/VendorConstructs'
import bjsLogo from '../assets/vendor-logos/bjs.svg'
import { login as loginBjs } from '@renderer/puppets/bjs'
import targetLogo from '../assets/vendor-logos/target.svg'
import { login as loginTarget } from '@renderer/puppets/target'
import wegmansLogo from '../assets/vendor-logos/wegmans.svg'
import { login as loginWegmans } from '@renderer/puppets/wegmans'
import wholeFoodsLogo from '../assets/vendor-logos/whole-foods.svg'
import { login as loginWholeFoods } from '@renderer/puppets/wholefoods'

// These actions are intentionally lightweight placeholders. Replace their bodies
// with each vendor's Puppeteer or API workflow without changing the selector UI.
const pendingVendorAction = async (): Promise<void> => Promise.resolve()

export const vendors: Vendor[] = [
  {
    id: 'bjs',
    name: "BJ's",
    logo: bjsLogo,
    loginURL: 'https://www.bjs.com/signIn',
    usernameDomSelector: '',
    passwordDomSelector: '',
    loginSubmitDomSelector: '',
    addToCartDomSelector: '',
    checkoutDomSelector: '',
    loginAction: loginBjs,
    logoutAction: pendingVendorAction
  },
  {
    id: 'target',
    name: 'Target',
    logo: targetLogo,
    loginURL: 'https://www.target.com/login?client_id=ecom-web-1.0.0&ui_namespace=ui-default&back_button_action=browser&keep_me_signed_in=true&kmsi_default=false&actions=create_session_request_username&signin_amr=true',
    usernameDomSelector: '',
    passwordDomSelector: '',
    loginSubmitDomSelector: '',
    addToCartDomSelector: '',
    checkoutDomSelector: '',
    loginAction: loginTarget,
    logoutAction: pendingVendorAction
  },
  {
    id: 'wegmans',
    name: 'Wegmans',
    logo: wegmansLogo,
    loginURL: 'placeholder',
    usernameDomSelector: '#signInName',
    passwordDomSelector: '#password',
    loginSubmitDomSelector: '',
    addToCartDomSelector: '',
    checkoutDomSelector: '',
    loginAction: loginWegmans,
    logoutAction: pendingVendorAction
  },
  {
    id: 'whole-foods',
    name: 'Whole Foods',
    logo: wholeFoodsLogo,
    loginURL: 'placeholder',
    usernameDomSelector: '',
    passwordDomSelector: '',
    loginSubmitDomSelector: '',
    addToCartDomSelector: '',
    checkoutDomSelector: '',
    loginAction: loginWholeFoods,
    logoutAction: pendingVendorAction
  }
]
