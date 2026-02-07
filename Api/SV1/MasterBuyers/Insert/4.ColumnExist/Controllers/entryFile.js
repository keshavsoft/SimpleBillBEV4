import {
    postDefaultFunc as postDefaultFuncFromRepo
} from '../Repos/entryFile.js';

let postFilterDataFromBodyFunc = (req, res) => {
    let LocalRequestBody = req.body;
	let LocalCoumnMobile = LocalRequestBody.Mobile;
	let LocalCoumnBuyerAddress = LocalRequestBody.BuyerAddress;
	let LocalCoumnBuyerName = LocalRequestBody.BuyerName;

    let LocalFromRepo = postDefaultFuncFromRepo({LocalCoumnBuyerName,LocalCoumnBuyerAddress,LocalCoumnMobile});

    if (LocalFromRepo.KTF === false) {
        res.status(409).send(LocalFromRepo.KReason);
        return;
    };

    res.set('Content-Type', 'text/plain');
    res.send(LocalFromRepo.SuccessText);
};

export {
    postFilterDataFromBodyFunc
};