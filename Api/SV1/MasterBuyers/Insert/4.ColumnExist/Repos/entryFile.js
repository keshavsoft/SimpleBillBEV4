import {
    postDefaultFunc as postDefaultFuncFromDal
} from '../Dals/entryFile.js';

let postDefaultFunc = ({LocalCoumnBuyerName,LocalCoumnBuyerAddress,LocalCoumnMobile}) => {
    let LocalFromDal = postDefaultFuncFromDal({LocalCoumnBuyerName,LocalCoumnBuyerAddress,LocalCoumnMobile});

    return LocalFromDal;
};

export {
    postDefaultFunc
};