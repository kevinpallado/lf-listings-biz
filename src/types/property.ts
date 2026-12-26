export type PropertyMedia = {
    MediaURL: string;
    X_MediaStream?: string | null;
};

export type Property = {
    ListingKey: string;
    ListingId: string;
    ListingType?: string;
    PropertyType?: string;
    UnparsedAddress: string;
    ListPrice?: number | string | null;
    OnMarketDate?: string | null;
    PublicRemarks?: string | null;
    YearBuilt?: number | null;

    BedroomsTotal?: number | null;
    BathroomsFull?: number | null;
    BathroomsHalf?: number | null;
    LivingArea?: number | null;
    BuildingAreaTotal?: number | null;
    StoriesTotal?: number | null;

    InteriorFeatures?: string | null;
    ExteriorFeatures?: string | null;
    AssociationAmenities?: string | null;
    ParkingFeatures?: string | null;
    Cooling?: string | null;
    Utilities?: string | null;
    SubdivisionName?: string | null;

    CommissionType?: string | null;
    CommissionAmount?: string | number | null;
    CompensationAgreementLink?: string | null;

    BackOfficeAddedBy?: string | null;
    AgentImage?: string | null;
    AgentBrokerOffice?: string | null;
    AgentContactNumber?: string | null;
    AgentEmail?: string | null;
    ListAgentFullName?: string | null;
    ListOfficeName?: string | null;
    ListAgentPreferredPhone?: string | null;
    ListAgentEmail?: string | null;

    Media?: PropertyMedia[] | null;
};
