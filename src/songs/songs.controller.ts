import { Controller, Post, Get, Put, Delete, Body } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song-dto';

@Controller('songs')
export class SongsController {

    constructor(private songsService: SongsService){}
    @Post()
    createASong(@Body() createSongDTO : CreateSongDto){
        return this.songsService.create(createSongDTO);
    }
    @Get()
    findAll(){
        return this.songsService.findAll();
    }

    @Get(':id')
    findOne(){
        return "Find one song based on id"
    }

    @Put(':id')
    updateSong(){
        return "Update a song based on id";
     }

     @Delete(':id')
     deleteSong(){
        return "Delete a song based on id";
     }
    }
