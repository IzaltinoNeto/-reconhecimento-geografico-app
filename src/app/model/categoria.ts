import { FormGroup } from '@angular/forms';

export default class Categoria{
    id : string;
    nome  : string;
   

    public static popularBaseadoEmFormGroup(registro: Categoria, formGroup: FormGroup) {
        registro.nome =  formGroup.value.nome;
       
        
    }
}
