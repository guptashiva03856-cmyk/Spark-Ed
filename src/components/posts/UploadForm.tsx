"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { collection, addDoc, serverTimestamp } from '@/lib/mock-db';
import { db } from '@/lib/mock-db';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const uploadSchema = z.object({
  caption: z.string().min(1, "Caption is required."),
  media: z.custom<FileList>().optional(),
  type: z.enum(['post', 'notice']),
}).refine(data => {
    if (data.type === 'post') {
        return !!data.media && data.media.length > 0;
    }
    return true;
}, {
    message: "An image or video is required for a regular post.",
    path: ['media']
});

type UploadValues = z.infer<typeof uploadSchema>;

export default function UploadForm() {
  const { user, userData } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);

  const form = useForm<UploadValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      caption: '',
      type: 'post',
    },
  });

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setMediaType(file.type.startsWith('image/') ? 'image' : 'video');
      form.setValue('media', e.target.files as FileList);
    } else {
        setPreview(null);
        setMediaType(null);
    }
  };

  const onSubmit = async (data: UploadValues) => {
    if (!user || !userData) {
      toast({ variant: 'destructive', title: 'You must be logged in to post.' });
      return;
    }
    setIsLoading(true);

    try {
      let imageUrl: string | undefined = undefined;
      let videoUrl: string | undefined = undefined;

      if (data.type === 'post' && preview) {
        if(mediaType === 'image') {
          imageUrl = preview;
        } else if (mediaType === 'video') {
          videoUrl = preview;
        }
      }

      const collectionRef = collection(db, 'posts');
      await addDoc(collectionRef, {
        authorId: user.uid,
        authorName: userData.name,
        authorProfilePic: userData.profilePic,
        caption: data.caption,
        imageUrl,
        videoUrl,
        type: data.type,
        timestamp: serverTimestamp(),
      });

      toast({ title: 'Post created successfully!' });
      router.push(data.type === 'notice' ? '/notices' : '/dashboard');
      
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Upload failed',
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const canPostNotice = userData?.role === 'teacher' || userData?.role === 'admin';
  const selectedType = form.watch('type');

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Create something new</CardTitle>
        <CardDescription>Share an update or notice with the network.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

          <div className="space-y-3">
            <Label>What would you like to create?</Label>
            <RadioGroup
              defaultValue="post"
              className="flex items-center gap-4 flex-wrap"
              onValueChange={(value) => form.setValue('type', value as 'post' | 'notice')}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="post" id="post" />
                <Label htmlFor="post">Regular Post</Label>
              </div>
              {canPostNotice && (
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="notice" id="notice" />
                  <Label htmlFor="notice">Notice</Label>
                </div>
              )}
            </RadioGroup>
          </div>

          <div className="space-y-2">
              <Label htmlFor="caption">Caption</Label>
              <Textarea id="caption" placeholder="What's on your mind?" {...form.register('caption')} />
              {form.formState.errors.caption && <p className="text-sm text-destructive">{form.formState.errors.caption.message}</p>}
          </div>

          { selectedType === 'post' && (
             <div className="space-y-2">
                <Label htmlFor="media">Image or Video</Label>
                <Input id="media" type="file" accept="image/*,video/*" onChange={handleMediaChange} />
                {preview && mediaType === 'image' && <img src={preview} alt="Image preview" className="mt-4 rounded-md object-cover w-full h-auto max-h-64" />}
                {preview && mediaType === 'video' && <video src={preview} controls className="mt-4 rounded-md w-full h-auto max-h-96" />}
                {form.formState.errors.media && <p className="text-sm text-destructive">{form.formState.errors.media.message}</p>}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Post
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
