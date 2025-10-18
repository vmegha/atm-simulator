const STORAGE_KEY = "atmData";

export interface StoredATMData {
    pin: string;
    balance: number;
}

export const getStoredData = (): StoredATMData => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : { pin: "1234", balance: 1000 };
};

export const setStoredData = (data: StoredATMData) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
