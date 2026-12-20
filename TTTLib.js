
/** 
 * Checks if (checkX, checkY) is within a circle of radius radius centered at (centerX, centerY). If checkLOS is true, it will check line of sight 
 * @param {integer} centerX 
 * @param {integer} centerY 
 * @param {integer} checkX 
 * @param {integer} checkY
 * @param {integer} radius  
 * @param {boolean} checkLOS 
 * */ 
export function checkRange(centerX, centerY, checkX, checkY, radius, checkLOS) {
    let dx = centerX - checkX,
        dy = centerY - checkY;

    distance = Math.sqrt(dx*dx + dy*dy);
    return distance <= radius, checkLOS;
}

function readData(id) {

}