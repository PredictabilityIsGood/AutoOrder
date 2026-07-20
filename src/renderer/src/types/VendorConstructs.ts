export type VendorAction = () => void | Promise<void>

export interface Vendor {
  id: string
  name: string
  logo: string
  loginURL: string
  usernameDomSelector: string
  passwordDomSelector: string
  loginSubmitDomSelector: string
  addToCartDomSelector: string
  checkoutDomSelector: string
  loginAction: VendorAction
  logoutAction: VendorAction
}

export type VendorItem = {
    itemURL: string
    itemQuantity: number
    skip: boolean
}