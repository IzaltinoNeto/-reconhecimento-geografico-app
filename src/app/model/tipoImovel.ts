import { FormGroup } from '@angular/forms';

export default class TipoImovel{
    id : string;
    nome  : string;
   

    public static popularBaseadoEmFormGroup(registro: TipoImovel, formGroup: FormGroup) {
        registro.nome =  formGroup.value.nome;
       
        
    }
}
