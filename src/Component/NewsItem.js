import React, { Component } from 'react'

export class NewsItem extends Component {

  render() {
    let {title, description, imageUrl, newsUrl, date, author, source} = this.props;
    return (
      <div className='my-3'>
        <div className="card">
      <span class="position-absolute top-0 translate-middle badge rounded-pill bg-danger" style={{left:'90%', zIndex:'1'}}>
    {source}
  
  </span>
  <img src={!imageUrl?"https://www.google.com/imgres?q=normal%20image&imgurl=https%3A%2F%2Fpng.pngtree.com%2Fthumb_back%2Ffh260%2Fbackground%2F20240522%2Fpngtree-abstract-blur-blue-orange-pastel-shade-and-white-with-minimal-and-image_15684077.jpg&imgrefurl=https%3A%2F%2Fpngtree.com%2Ffree-backgrounds-photos%2Fnormals&docid=uZZpYedRH2IpxM&tbnid=rlU2HXBUpbBMrM&vet=12ahUKEwizufu2toiUAxWn4jgGHbjHEFoQnPAOegQIFRAB..i&w=720&h=404&hcb=2&itg=1&ved=2ahUKEwizufu2toiUAxWn4jgGHbjHEFoQnPAOegQIFRAB":imageUrl} className="card-img-top" alt="..."/>
  <div className="card-body">
    <p className='card-title' ><strong>Author- {!author?"Unknown":author}</strong> </p>
    <h5 className="card-title">{title}</h5>
    <p className="card-text">{description}</p>
    <p className='card-text'><strong>Published At- </strong>{new Date(date).toGMTString()}</p>
    <a rel='noreferrer' href={newsUrl} target="-blank" className="btn btn-sm btn-primary">Read More </a>
  </div>
</div>
      </div>
    )
  }
}

export default NewsItem
