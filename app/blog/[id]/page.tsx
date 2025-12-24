import React from 'react'
import { articles } from '@/app/data'
import { title } from 'process'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

export async function generateMetadata ({params} : {params : Promise<{id: string}>}){

    const {id} = await params

    const article = articles.find((element) => element.id === parseInt(id));

    return {
        title : article?.title,
        description : article?.description
    }

}


export default async function ArticlePage({params} : {params : Promise<{id: string}>}) {

    const {id} = await params

    const article = articles.find((element) => element.id === parseInt(id));

    if(parseInt(id) > articles.length){

        notFound()
    }
 
    return (
    <>
        { article && 
        <div style={{padding: "1rem"}}>
            <h2>{article.title} le {article.date} par {article.author}</h2>
            <div>{article.description}</div>
        </div>
        }    
    </>
  )
}
