import { useState, useEffect } from "react";

export function useHashNavigation () {
    const [hash, setHash] = useState(location.hash);

    
    useEffect(() => {
        
        const handleHashChange = () => {
            setHash(location.hash);
        }

        window.addEventListener('hashchange', handleHashChange)

        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        }
        }, []); 
        
        const cleannedHash = hash.replaceAll('#', '').toLocaleLowerCase()

    return {
        page: cleannedHash ? cleannedHash.split(':')[0] : 'home',
        param: cleannedHash.split(':')[1]
    }
}
