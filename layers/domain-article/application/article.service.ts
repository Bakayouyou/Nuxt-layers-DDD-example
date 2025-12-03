import { Article } from '../domain/article.entity'

export class ArticleService {
  private articles: Article[] = [
    new Article(1, 'Premier article'),
    new Article(2, 'Deuxième article')
  ]

  getAll(): Article[] {
    return this.articles
  }

  getById(id: number): Article | undefined {
    return this.articles.find(a => a.id === id)
  }
}
