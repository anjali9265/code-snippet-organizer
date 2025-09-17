import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { CreateSnippetRequest } from '../../../../lib/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const language = searchParams.get('language');
    const tag = searchParams.get('tag');
    const favorites = searchParams.get('favorites');

    let where: any = {};

    // Add search filter
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { code: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }

    // Add language filter
    if (language) {
      where.language = language;
    }

    // Add tag filter
    if (tag) {
      where.tags = { has: tag };
    }

    // Add favorites filter
    if (favorites === 'true') {
      where.isFavorite = true;
    }

    const snippets = await prisma.snippet.findMany({
      where,
      orderBy: { updatedAt: 'desc' }
    });

    return NextResponse.json(snippets);
  } catch (error) {
    console.error('Error fetching snippets:', error);
    return NextResponse.json(
      { error: 'Failed to fetch snippets' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateSnippetRequest = await request.json();

    // Validate required fields
    if (!body.title || !body.code || !body.language) {
      return NextResponse.json(
        { error: 'Title, code, and language are required' },
        { status: 400 }
      );
    }

    const snippet = await prisma.snippet.create({
      data: {
        title: body.title,
        description: body.description || null,
        code: body.code,
        language: body.language,
        tags: body.tags || [],
        sourceUrl: body.sourceUrl || null,
        sourcePage: body.sourcePage || null,
        isFavorite: body.isFavorite || false,
      }
    });

    return NextResponse.json(snippet, { status: 201 });
  } catch (error) {
    console.error('Error creating snippet:', error);
    return NextResponse.json(
      { error: 'Failed to create snippet' },
      { status: 500 }
    );
  }
}