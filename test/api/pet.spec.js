// Bibliotecas e Framework
const supertest = require('supertest')
const petId = 33390799

// Funcões ou Métodos
describe('PetStore Swagger', ()=>{
    //Atributos do grupo/describe
    const request = supertest('https://petstore.swagger.io/v2') // BaseURL
   
    //Funções de Apoio 
    it('POST Pet', async () =>{
        //Atributos, Campos, Caracteristicas, Configurações
        const pet = await require('../../vendors/json/pet.json')
       // funcao de test em si
        return await request
            .post('/pet')
            .send(pet)
            .then((res) => {
                expect(res.statusCode).toBe(200)
                expect(res.body.id).toBe(petId)
                expect(res.body.name).toBe('Rock')
                expect(res.body.category.name).toBe('dog')
                expect(res.body.tags[0].name).toBe('vaccined')

            })
    })
    it ('GET Pet', async () =>{
        return await request
        .get(`/pet/${petId}`)
        .then((res) =>{
            expect(res.statusCode).toBe(200)
            expect(res.body.id).toBe(petId)
            expect(res.body.status).toBe('available')
        })
    })
    it ('PUT Pet', async () =>{
        const pet = await require('../../vendors/json/petput.json')
        return await request
            .put('/pet')
            .send(pet)
            .then((res) => {
                expect(res.statusCode).toEqual(200)
                expect(res.body.status).toBe('sold')
            })
        
    })
    it ('DELETE Pet', async () =>{
        return await request
            .delete(`/pet/${petId}`)
            .then((res) => {
                expect(res.statusCode).toEqual(200)
                expect(res.body.code).toEqual(200)
                expect(res.body.message).toEqual(petId.toString())
            })
    })
    
})
 