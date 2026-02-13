// Bibliotecas e Framework
const supertest = require('supertest')
const petId = 33390799

// Funcões ou Métodos
describe('PetStore Swagger', ()=>{
    //Atributos do grupo/describe
    const request = supertest('https://petstore.swagger.io/v2') // BaseURL
    const massa1 = require('../../vendors/json/massaPet')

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
    it.each(massa1.array.map(elemento =>[
        elemento.nomePet,
        elemento.idPet,
        elemento.nomeCategoria,
        elemento.idCategoria
    ]))
    //%s pega o primeiro campo do registro
    ('POST Pet Data Driven Simples: %s', async (nomePet, idPet, nomeCategoria, idCategoria) =>{
        const pet = await require('../../vendors/json/pet.json')
       
    //substituimos os campos que queremos personalizar atraves da massa
    pet.id = idPet
    pet.name = nomePet
    pet.category.id = idCategoria
    pet.category.name = nomeCategoria

        return await request
            .post('/pet')
            .send(pet)
            .then((res) => {
                expect(res.statusCode).toBe(200)
                expect(res.body.id).toBe(idPet)
                expect(res.body.name).toBe(nomePet)
                expect(res.body.category.name).toBe(nomeCategoria)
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

    // testes data driven do CRUD
    massa1.array.forEach(({nomePet, idPet, nomeCategoria, idCategoria}) => {
       it (`POST Pet Data Drive ForEach- ${nomePet}`, () =>{
            const pet = require('../../vendors/json/pet.json')
       
    //substituimos os campos que queremos personalizar atraves da massa
    pet.id = idPet
    pet.name = nomePet
    pet.category.id = idCategoria
    pet.category.name = nomeCategoria

        return request
            .post('/pet')
            .send(pet)
            .then((res) => {
                expect(res.statusCode).toBe(200)
                expect(res.body.id).toBe(idPet)
                expect(res.body.name).toBe(nomePet)
                expect(res.body.category.name).toBe(nomeCategoria)
                expect(res.body.tags[0].name).toBe('vaccined')

            })
       })//fim do post forEach

       it (`GET Pet Data Drive ForEach- ${nomePet}`, async () =>{
        return await request
        .get(`/pet/${idPet}`)
        .then((res) =>{
            expect(res.statusCode).toBe(200)
            expect(res.body.id).toBe(idPet)
            expect(res.body.status).toBe('available')
        })
    })
    it (`PUT Pet Data Drive ForEach- ${nomePet}`, async () =>{
        const pet = await require('../../vendors/json/petput.json')
        
        pet.id = idPet
        pet.name = nomePet
        pet.category.id = idCategoria
        pet.category.name = nomeCategoria
        
        return await request
            .put('/pet')
            .send(pet)
            .then((res) => {
                expect(res.statusCode).toEqual(200)
                expect(res.body.status).toBe('sold')
            })
        
    })
    it (`DELETE Pet Data Drive ForEach- ${nomePet}`, async () =>{
        return await request
            .delete(`/pet/${idPet}`)
            .then((res) => {
                expect(res.statusCode).toEqual(200)
                expect(res.body.code).toEqual(200)
                expect(res.body.message).toEqual(idPet.toString())
            })
    })

    })//fim do ForEach
    
})
 