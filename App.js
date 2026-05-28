// UseState é uma ferramenta que cria memória quando o valor muda, a tela atualiza automaticamente 

import React, {UseState} from "react";

//View-> é como uma caixa que organiza os elementos 
//text-> é o único jeito fr mostrar texto na tela
//TouchbleOpacity-> botão que podemos personalizar
//StyleSheet-> onde criamos os estilos (css sem js)
//Animated-> permite criar animações suaves
//Easing->controla o ritmo das animações

import { View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
 } from "react-native-web";

 //banco de perguntas 
 // uma lista de (array) de objetos
 //cada objeto é uma pergunta com suas opções de perguntas e respostas corretas

 const perguntas = [
  {
    pergunta:'Qual a empresa criou o React?',
    opcoes:['Google', 'Meta', 'Microsoft', 'Apple'],
    correta: 'Meta',
    emoji: '⚛️'
  },
  {
    
    pergunta:'Qual a linguagem o React Native usa?',
    opcoes:['Pyton', 'javascipt'],
    correta: 'JavaScript',
    emoji: '⚛️'
  }

  {
    
    pergunta:'Qual o hook usam para criar estado?',
    opcoes:['Prps', 'Hooks','Estado(State)', 'componentes'],
    correta: 'Estado(State)',
    emoji: '⚛️'
  },

  {
    
    pergunta:'O que JSK significa?',
    opcoes:['Java Style Extension', 'JavaScript XML', 'JSON Syntax extra', 'Just Some example'],
    correta: 'JavaScript XML',
    emoji: '🏷️'
  },

  {  
    
    pergunta:'O que é um componente no React?',
    opcoes:['Um banco de dados', 'Um pedaço reutilizável da tela', 'um servidor','um arquivo css'],
    correta: 'um pedaço reutilizável da tela',
    emoji: '🧠'
  },

    {
    
    pergunta:'Qual a empresa criou o React?',
    opcoes:['Google', 'Meta', 'Microsoft', 'Apple'],
    correta: 'Meta',
    emoji: '⚛️'
  },

    {
    
    pergunta:'Qual a empresa criou o React?',
    opcoes:['Google', 'Meta', 'Microsoft', 'Apple'],
    correta: 'Meta',
    emoji: '⚛️'
  },
 ];