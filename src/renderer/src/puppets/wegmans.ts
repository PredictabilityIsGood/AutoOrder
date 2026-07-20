import { Vendor, VendorItem } from "@renderer/types/VendorConstructs";

export const login = async (username: string, password: string, vendor: Vendor) => {
    // OPEN PUPPETEER TO LANDING PAGE
    const landingURL = 'https://www.wegmans.com/';

    //CLICK THROUGH LANDING TO GET TEMP SESSION INFO
    const loginButtonSelector = '.component--site-header-desktop-sign-in-greeting-button';

    //ENTER CREDENTIALS INTO VENDOR PARAMETER SUPPLIED USER/PASS FIELDS
    
    //CLICK VENDOR PARAMETER SUPPLIED SUBMISSION ELEMENT
    
}

export const order = async (items: VendorItem[]) => {
    //ITERATE VENDOR ITEMS AND ADD TO CART

    //PURCHASE
};