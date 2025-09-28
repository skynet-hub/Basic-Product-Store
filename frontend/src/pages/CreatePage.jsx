import { Box, Button, Container, Heading, Input, useColorModeValue, VStack } from '@chakra-ui/react'
import React, { useState } from 'react'
import { useProductStore } from '../../store/product.js'
import { useToast } from '@chakra-ui/react'

function CreatePage() {
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        image: ""
    })

    const {createProduct} = useProductStore()
    const toast = useToast()
    const handleAddProduct = async () => {
        const { success, message } = await createProduct(newProduct)
        if (!success){
            toast({
                title: "Product Not Created!",
                description: "Error creating product",
                status: "error",
                isClosable: true
            })
        } else {
            toast({
                title: "Product created",
                description: "Successfully created product",
                status: "success",
                isClosable: true
            })
        }
        setNewProduct({name: "", price: "", image: ""})
    }
  return (
    <Container maxW={"container.sm"}>
        <VStack spacing={"8"}>
            <Heading as={"h1"} textAlign={"center"} size={"2xl"}>
                Create New Product
            </Heading>
            <Box w={"full"} shadow={"md"} rounded={"lg"}
              p={"6"} bg={useColorModeValue("white", "gray.800")}
            >

              <VStack spacing={"4"}>
                <Input
                  placeholder='Product Name'
                  name='name'
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                >
                </Input>

                <Input
                  placeholder='Price'
                  name='price'
                  value={newProduct.price}
                  type='Number'
                  onChange={(e) => setNewProduct({...newProduct, price:e.target.value})}
            
                >
                </Input>

                <Input
                  placeholder='Image'
                  name='image'
                  value={newProduct.image}
                  onChange={e => setNewProduct({...newProduct, image: e.target.value})}
                >
                </Input>

                <Button w={"full"} colorScheme='blue' onClick={handleAddProduct}>Add Product</Button>
              </VStack>  

            </Box>
        </VStack>
    </Container>
  )
}

export default CreatePage