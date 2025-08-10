export type Unit={id:string;unitNumber:string;floor?:number;area?:number;rent:number;status:"available"|"reserved"|"occupied"|"comingSoon";availableDate?:string};
export type Floorplan={id:string;name:string;code?:string;beds:0|1|2|3;baths:number;area:{value:number;unit:"sqft"|"sqm"};imageUrl?:string;units:Unit[]};
export type Property={id:string;name:string;slug:string;address:string;amenities:string[];description?:string};
