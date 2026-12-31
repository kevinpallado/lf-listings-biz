export type PropertyMedia = {
    MediaURL: string | null;
};

/** A listing from `GET /api/v1/listings/{id}`. MLS and off-market listings have the same keys. */
export type Property = {
    ListingKey: string;
    ListingId: string | null;
    MlsStatus: string | null;
    ListingType: string;
    PropertyType: string | null;
    UnparsedAddress: string | null;
    /** Already formatted, e.g. "$450,000.00". */
    ListPrice: string | null;
    /** YYYY-MM-DD */
    OnMarketDate: string | null;
    PublicRemarks: string | null;
    /** Off-market listings send these counts and the year as strings. */
    YearBuilt: number | string | null;

    BedroomsTotal: number | string | null;
    BathroomsFull: number | string | null;
    BathroomsHalf: number | string | null;
    /** Already formatted, e.g. "1,500". */
    LivingArea: string | null;
    BuildingAreaTotal: number | null;
    StoriesTotal: number | null;

    InteriorFeatures: string | null;
    ExteriorFeatures: string | null;
    AssociationAmenities: string | null;
    ParkingFeatures: string | null;
    Cooling: string | null;
    Utilities: string | null;
    SubdivisionName: string | null;
    ListOfficeName: string | null;

    /** From the back-office record, so null for an MLS listing that isn't in the back office. */
    AgentName: string | null;
    AgentLicenseNumber: string | null;
    AgentEmail: string | null;
    AgentContactNumber: string | null;
    AgentImage: string | null;
    CommissionType: string | null;
    /** Null until the agreement is approved. */
    CompensationAgreementLink: string | null;
    CompensationAgreementName: string | null;

    Media: PropertyMedia[];
};
