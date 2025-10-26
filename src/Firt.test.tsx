import {render} from "@testing-library/react";
import First from "./First.tsx";


describe('first test', ()=>{
    it('should render component', ()=>{
        render(<First/>)
        expect(true).toBeTruthy()
    })
})