import React from 'react';
import { defaultAtmHeader, loggedInAtmHeader } from './constant'
import { useATM } from '../../hooks/useATM';
// interface Props {
//     mode: string;
//     setMode: (mode: string) => void;
//     unlocked: boolean;
// }


export const AtmHeader: React.FC = () => {
    const { isUserLoggedIn } = useATM();
    const message = isUserLoggedIn() ? loggedInAtmHeader : defaultAtmHeader;
    return (
        <div>
            <p className="screen-title">{message}</p>
        </div>
    );
};