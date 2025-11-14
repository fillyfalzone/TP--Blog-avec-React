import { useEffect, useRef } from "react";

export function useDocumentTitle(title) {
    const originalTitleRef = useRef(null);

    useEffect(() => {
        // Stocker le titre original seulement lors du premier montage
        if (originalTitleRef.current === null) {
            originalTitleRef.current = document.title;
        }

        // Mettre à jour le titre si fourni
        if (title) {
            document.title = title;
        }

        // Cleanup : restaurer le titre original au démontage du composant
        return () => {
            if (originalTitleRef.current) {
                document.title = originalTitleRef.current;
            }
        };
    }, [title]);
}
