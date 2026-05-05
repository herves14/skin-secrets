import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { getToken } from "next-auth/jwt"; // On utilise getToken (plus simple)

// 1. CONFIGURATION CLOUDINARY
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const runtime = 'nodejs';

export async function POST(request: Request) {
  console.log("--- DÉBUT DE LA REQUÊTE ---");
  
  try {
    // 2. SÉCURITÉ : Vérifie si l'utilisateur est connecté
    // getToken ne demande pas d'importer authOptions, donc plus d'erreur "Module not found"
    const token = await getToken({ req: request as any });
    
    if (!token) {
      console.log("ÉCHEC : Utilisateur non connecté.");
      return NextResponse.json({ error: "Accès non autorisé" }, { status: 401 });
    }

    // 3. RÉCUPÉRATION DU FICHIER
    const formData = await request.formData();
    const file = formData.get('file');

    // Vérification du format
    if (!file || !(file instanceof Blob)) {
      console.log("ÉCHEC : Le fichier reçu n'est pas un binaire (reçu : " + typeof file + ")");
      return NextResponse.json({ 
        error: 'Aucun fichier valide reçu.' 
      }, { status: 400 });
    }

    // 4. CONVERSION EN BUFFER (Pour Cloudinary)
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    console.log("ENVOI À CLOUDINARY...");

    // 5. ENVOI RÉEL
    const result: any = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "brillance-skin" },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      uploadStream.end(buffer);
    });

    console.log("✅ UPLOAD RÉUSSI !");
    
    return NextResponse.json({ 
      url: result.secure_url,
      success: true 
    }, { status: 200 });

  } catch (error: any) {
    console.error("ERREUR :", error.message);
    return NextResponse.json({ 
      error: 'Erreur lors de l upload', 
      details: error.message 
    }, { status: 500 });
  }
}