import React from 'react'
import Link from 'next/link'
import { Article } from '../type'
import { articles } from '../data'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Ben Bk le blog",
    description: "Bienvenue sur mon blog",
  };

export default function BlogPage() {


  return (
    <div >
        {articles.map((article)=> {

            const link = `blog/${article.id}`
            return(
                <div key={article.id} style={{padding : '1rem'}}>
                    <h2>{article.title} le {article.date} par {article.author}</h2>
                    <Link href={link} style={{color: 'blue'}}>Voir l'article </Link>
                </div>
            )
        })}
    </div>
  )
}
