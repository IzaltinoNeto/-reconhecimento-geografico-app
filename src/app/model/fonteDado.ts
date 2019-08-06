import { FormGroup } from '@angular/forms';

export default class FonteDado{
    id : string;
    descricao  : string;
   

    public static popularBaseadoEmFormGroup(registro: FonteDado, formGroup: FormGroup) {
        registro.descricao =  formGroup.value.descricao;
       
        
    }
}
