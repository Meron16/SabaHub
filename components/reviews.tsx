"use client"

import { useState } from 'react'
import { Star, User, ThumbsUp, ThumbsDown } from 'lucide-react'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
import { Rating } from './rating'
// import { useLanguage } from './language-provider'
// import { useAuth } from './auth-provider'

interface Review {
  id: string
  userId: string
  userName: string
  rating: number
  comment: string
  date: string
  helpful: number
  notHelpful: number
}

interface ReviewsProps {
  productId: string
  reviews: Review[]
  onAddReview?: (rating: number, comment: string) => void
}

export function Reviews({ productId, reviews, onAddReview }: ReviewsProps) {
  const [showAddReview, setShowAddReview] = useState(false)
  const [newRating, setNewRating] = useState(0)
  const [newComment, setNewComment] = useState('')
  
  // Simple translation function
  const t = (key: string) => {
    const translations: Record<string, string> = {
      'product.reviews': 'Reviews',
      'product.add_review': 'Add Review',
      'product.write_review': 'Write a Review',
      'product.review_placeholder': 'Share your thoughts about this product...',
      'common.save': 'Save',
      'common.cancel': 'Cancel'
    }
    return translations[key] || key
  }

  const handleSubmitReview = () => {
    if (newRating === 0 || !newComment.trim()) return
    
    onAddReview?.(newRating, newComment)
    setNewRating(0)
    setNewComment('')
    setShowAddReview(false)
  }

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0

  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: reviews.length > 0 ? (reviews.filter(r => r.rating === star).length / reviews.length) * 100 : 0
  }))

  return (
    <div className="space-y-6">
      {/* Reviews Summary */}
      <div className="bg-muted rounded-2xl p-6 border border-border">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">{t('product.reviews')}</h3>
            <div className="flex items-center gap-2 mb-2">
              <Rating rating={averageRating} size="lg" showValue={true} />
              <span className="text-muted-foreground">({reviews.length} {t('product.reviews').toLowerCase()})</span>
            </div>
          </div>
          <Button 
            onClick={() => setShowAddReview(true)}
            className="bg-primary text-white"
          >
            {t('product.add_review')}
          </Button>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {ratingDistribution.map(({ star, count, percentage }) => (
            <div key={star} className="flex items-center gap-3">
              <span className="text-sm font-medium w-8">{star}</span>
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <div className="flex-1 bg-muted rounded-full h-2">
                <div 
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-sm text-muted-foreground w-8">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Add Review Form */}
      {showAddReview && (
        <div className="bg-muted rounded-2xl p-6 border border-border">
          <h4 className="text-lg font-semibold text-foreground mb-4">{t('product.write_review')}</h4>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Rating</label>
              <Rating
                rating={newRating}
                onRatingChange={setNewRating}
                interactive={true}
                size="lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Comment</label>
              <Textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder={t('product.review_placeholder')}
                className="min-h-[100px]"
              />
            </div>
            <div className="flex gap-3">
              <Button onClick={handleSubmitReview} className="bg-primary text-white">
                {t('common.save')}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowAddReview(false)}
              >
                {t('common.cancel')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-muted rounded-2xl p-6 border border-border">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{review.userName}</h4>
                  <div className="flex items-center gap-2">
                    <Rating rating={review.rating} size="sm" />
                    <span className="text-sm text-muted-foreground">{review.date}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-foreground mb-4 leading-relaxed">{review.comment}</p>
            
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition">
                <ThumbsUp size={16} />
                <span>Helpful ({review.helpful})</span>
              </button>
              <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition">
                <ThumbsDown size={16} />
                <span>Not helpful ({review.notHelpful})</span>
              </button>
            </div>
          </div>
        ))}
        
        {reviews.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No reviews yet. Be the first to review this product!</p>
          </div>
        )}
      </div>
    </div>
  )
}
