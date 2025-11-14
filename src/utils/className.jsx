/**
 * Permet d'ajouter la classe 'active' à une chaîne de caractères si la condition est vraie.
 * @param {*} condition 
 * @param {*} className 
 * @returns  {string}
 */
export function activeClassIf(condition, className) {
    if (!condition) {
        return className;
    }
    if(!className) {
        return 'active';
    }
    return `${className} active`;
}