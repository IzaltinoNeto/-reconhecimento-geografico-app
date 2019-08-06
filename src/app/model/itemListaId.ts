import { FormGroup } from '@angular/forms';

export default class ItemListaId{
    imovelId : number;
    listaId  : number;
   

    constructor(imovelId : number, listaId : number){
        this.imovelId = imovelId;
        this.listaId = listaId;

    }
}
