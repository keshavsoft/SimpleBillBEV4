import { StartFunc as StartFuncFromInsertToFile } from '../KFs/insertToFile.js';

let postDefaultFunc = ({LocalCoumnBuyerName,LocalCoumnBuyerAddress,LocalCoumnMobile}) => {
    let LocalFromLowDb = StartFuncFromInsertToFile({LocalCoumnBuyerName,LocalCoumnBuyerAddress,LocalCoumnMobile});

    return LocalFromLowDb;
};

export {
    postDefaultFunc
};