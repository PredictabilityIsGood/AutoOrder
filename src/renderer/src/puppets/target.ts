import { Vendor, VendorItem } from "@renderer/types/VendorConstructs";

export const login = async (username: string, password: string, vendor: Vendor) => {
    //OPEN PUPPETEER TO VENDOR PARAMETER SUPPLIED LOGIN PAGE 

    //ENTER CREDENTIALS INTO VENDOR PARAMETER SUPPLIED USER/PASS FIELDS

    //CLICK VENDOR PARAMETER SUPPLIED SUBMISSION ELEMENT
}

export const order = async (Vendoritems: VendorItem[]) => {
    //ITERATE VENDOR ITEMS AND ADD TO CART

    //PURCHASE
};