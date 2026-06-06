'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Produit } from '@/types'

const CATEGORIES = ['Soins visage', 'Soins corps']
const GAMMES = [
  'Anti-Taches',
  'Lissage & Fermeté',
  'Anti-Imperfections',
  'Éclat & Douceur',
  'Protection Solaire',
  'Peaux Déshydratées',
  'Peaux Très Sèches',
  'Peaux Atopiques',
]
const BADGES = ['', 'Nouveau', 'Best-Seller', 'SPF 50+', 'Promo']

interface Props {
  produit?: Produit
  mode: 'create' | 'edit'
}

export default function ProduitForm({ produit, mode }: Props) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    nom: produit?.nom || '',
    description: produit?.description || '',
    prix: produit?.prix?.toString() || '',
    categorie: produit?.categorie || 'Soins visage',
    gamme: produit?.gamme || '',
    badge: produit?.badge || '',
    stock: produit?.stock?.toString() || '100',
    actif: produit?.actif ?? true,
    image: produit?.image || '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    const val =
      type === 'checkbox' ? (e.target as HTMLInputElement).checked : value

    setForm((prev) => ({
      ...prev,
      [name]: val,
    }))
  }

  // ✅ CORRECTION : on extrait bien files[0] pour obtenir un File (Blob)
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files

    if (!files || files.length === 0) return

    const selectedFile = files[0] // ✅ Était : files (FileList entière → envoyait "[object FileList]")

    setUploading(true)
    setError('')

    const formData = new FormData()
    formData.append('file', selectedFile) // ✅ On passe bien un File (Blob binaire)

    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        // Note : Ne pas définir Content-Type, le navigateur s'en charge (multipart/form-data + boundary)
        body: formData,
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || "Échec du téléversement")
      }

      const data = await res.json()

      // Mise à jour de l'URL Cloudinary dans le state
      setForm((prev) => ({ ...prev, image: data.url }))
    } catch (err: any) {
      console.error('Erreur Upload:', err)
      setError("Impossible d'envoyer l'image : " + err.message)
    } finally {
      setUploading(false)
      // Réinitialisation de l'input pour pouvoir re-sélectionner le même fichier
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const url =
      mode === 'create'
        ? '/api/admin/produits'
        : `/api/admin/produits/${produit?.id}`
    const method = mode === 'create' ? 'POST' : 'PUT'

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          prix: parseFloat(form.prix) || 0,
          stock: parseInt(form.stock) || 0,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Erreur lors de l'enregistrement")
      }

      setSuccess(true)
      setTimeout(() => {
        router.push('/admin/produits')
        router.refresh()
      }, 1200)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // STYLES
  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: '1px solid rgba(201,169,110,0.3)',
    background: 'white',
    fontSize: '14px',
    fontFamily: 'inherit',
    color: '#333',
    outline: 'none',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '10px',
    letterSpacing: '2px',
    textTransform: 'uppercase' as const,
    color: '#666',
    marginBottom: '8px',
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}
    >
      {success && (
        <div
          style={{
            background: '#E8F5E9',
            border: '1px solid #A5D6A7',
            color: '#2E7D32',
            padding: '14px 20px',
            marginBottom: '24px',
            fontSize: '13px',
          }}
        >
          ✓ Produit {mode === 'create' ? 'créé' : 'modifié'} avec succès !
        </div>
      )}

      {error && (
        <div
          style={{
            background: '#FFEBEE',
            border: '1px solid #EF9A9A',
            color: '#C62828',
            padding: '14px 20px',
            marginBottom: '24px',
            fontSize: '13px',
          }}
        >
          ✕ {error}
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
          marginBottom: '24px',
        }}
      >
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Nom du produit *</label>
          <input
            type="text"
            name="nom"
            value={form.nom}
            onChange={handleChange}
            required
            placeholder="Ex: Savon Skin Secrets Bismid"
            style={inputStyle}
          />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Photo du produit</label>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              style={{ display: 'none' }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              style={{
                padding: '12px 24px',
                background: 'white',
                border: '1px solid #333',
                color: '#333',
                fontSize: '10px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                cursor: uploading ? 'not-allowed' : 'pointer',
                opacity: uploading ? 0.5 : 1,
              }}
            >
              {uploading
                ? 'Téléchargement...'
                : form.image
                ? 'Changer la photo'
                : 'Choisir un fichier'}
            </button>

            {form.image && (
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  border: '1px solid #ddd',
                  position: 'relative',
                }}
              >
                <img
                  src={form.image}
                  alt="Aperçu"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, image: '' }))}
                  style={{
                    position: 'absolute',
                    top: -8,
                    right: -8,
                    background: '#C62828',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    cursor: 'pointer',
                    fontSize: '10px',
                  }}
                >
                  ✕
                </button>
              </div>
            )}
          </div>
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Description *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={4}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
        </div>

        <div>
          <label style={labelStyle}>Prix (FCFA) *</label>
          <input
            type="number"
            name="prix"
            value={form.prix}
            onChange={handleChange}
            required
            min="0"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Stock disponible *</label>
          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            required
            min="0"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Catégorie *</label>
          <select
            name="categorie"
            value={form.categorie}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={labelStyle}>Gamme spécifique</label>
          <select
            name="gamme"
            value={form.gamme}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Aucune</option>
            {GAMMES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={labelStyle}>Badge (Affiché sur l'image)</label>
          <select
            name="badge"
            value={form.badge}
            onChange={handleChange}
            style={inputStyle}
          >
            {BADGES.map((b) => (
              <option key={b} value={b}>
                {b || 'Aucun'}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <input
            type="checkbox"
            name="actif"
            id="actif"
            checked={form.actif}
            onChange={handleChange}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          <label
            htmlFor="actif"
            style={{ ...labelStyle, marginBottom: 0, cursor: 'pointer' }}
          >
            En ligne
          </label>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'flex-end',
          marginTop: '40px',
          borderTop: '1px solid #eee',
          paddingTop: '24px',
        }}
      >
        <button
          type="button"
          onClick={() => router.push('/admin/produits')}
          style={{
            background: 'none',
            border: 'none',
            color: '#888',
            cursor: 'pointer',
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          Annuler
        </button>
        <button
          type="submit"
          disabled={loading || uploading || success}
          style={{
            padding: '14px 40px',
            background: '#333',
            color: '#C9A96E',
            border: 'none',
            fontSize: '10px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            cursor: loading || uploading ? 'not-allowed' : 'pointer',
            fontWeight: 600,
          }}
        >
          {loading
            ? 'Enregistrement...'
            : mode === 'create'
            ? 'Créer le produit'
            : 'Mettre à jour'}
        </button>
      </div>
    </form>
  )
}